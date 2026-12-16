"""The API: send OTP, verify OTP, submit the form."""
import re
import time
from datetime import timedelta

import jwt
from fastapi import APIRouter, Body, Depends, Request
from fastapi.responses import JSONResponse

from .db import now
from .validate import normalize_phone, validate_join

OTP_COOLDOWN_SEC = 120  # gap before "Resend OTP"
OTP_TTL_MIN = 10        # how long an OTP stays valid
MAX_WRONG_OTP = 5


def fail(status, message, **extra):
    return JSONResponse({"error": message, **extra}, status_code=status)


class TooMany(Exception):
    pass


def rate_limit(window_sec, max_hits):
    hits = {}

    def check(request: Request):
        ip = request.client.host if request.client else "unknown"
        recent = [t for t in hits.get(ip, []) if time.time() - t < window_sec]
        if len(recent) >= max_hits:
            raise TooMany()
        hits[ip] = recent + [time.time()]

    return Depends(check)


def create_router(config, store, otp, send_mails):
    router = APIRouter(prefix="/api")

    @router.get("/health")
    async def health():
        return {"ok": True}

    @router.post("/otp/send", dependencies=[rate_limit(3600, 10)])
    async def send_otp(body: dict = Body(..., examples=[{"phone": "9876543210"}])):
        phone = normalize_phone(body.get("phone"))
        if not phone:
            return fail(400, "Enter a valid 10-digit mobile number.")
        if await store.find_applicant(phone):
            return fail(409, "This mobile number is already registered with us.")

        session = await store.get_otp(phone)
        if session:
            wait = OTP_COOLDOWN_SEC - int((now() - session["lastSentAt"]).total_seconds())
            if wait > 0:
                return fail(429, f"Please wait {wait}s before requesting another OTP.", retryAfter=wait)

        try:
            session_id = await otp.send(phone)
        except Exception as error:
            print("2Factor send failed:", type(error).__name__)
            return fail(502, "OTP service is not reachable right now. Try again in a minute.")
        if not session_id:
            return fail(502, "We could not send the OTP. Check the number and try again.")

        await store.save_otp(phone, session_id, now() + timedelta(minutes=OTP_TTL_MIN))
        return {"ok": True, "cooldown": OTP_COOLDOWN_SEC}

    @router.post("/otp/verify", dependencies=[rate_limit(900, 20)])
    async def verify_otp(body: dict = Body(..., examples=[{"phone": "9876543210", "otp": "123456"}])):
        phone = normalize_phone(body.get("phone"))
        code = str(body.get("otp") or "").strip()
        if not phone or not re.fullmatch(r"[0-9]{4,8}", code):
            return fail(400, "Enter the OTP you received.")

        session = await store.get_otp(phone)
        if not session or session["expiresAt"] < now():
            return fail(400, "This OTP has expired. Please request a new one.")
        if session["attempts"] >= MAX_WRONG_OTP:
            await store.delete_otp(phone)
            return fail(429, "Too many wrong attempts. Please request a new OTP.")

        try:
            correct = await otp.verify(session["sessionId"], code)
        except Exception as error:
            print("2Factor verify failed:", type(error).__name__)
            return fail(502, "OTP service is not reachable right now. Try again.")

        if not correct:
            left = max(0, MAX_WRONG_OTP - await store.add_attempt(phone))
            if not left:
                return fail(400, "Too many wrong attempts. Please request a new OTP.")
            return fail(400, f"Incorrect OTP. {left} attempt{'' if left == 1 else 's'} left.")

        await store.delete_otp(phone)
        payload = {"phone": phone, "purpose": "join", "exp": now() + timedelta(minutes=20)}
        return {"ok": True, "token": jwt.encode(payload, config.jwt_secret, algorithm="HS256")}

    example = {"phone": "9876543210", "verifyToken": "token from /api/otp/verify", "name": "Test User",
               "email": "test@example.com", "organisation": "", "role": "Tester", "message": "", "consent": True}

    @router.post("/join", status_code=201, dependencies=[rate_limit(3600, 10)])
    async def join(body: dict = Body(..., examples=[example])):
        phone = normalize_phone(body.get("phone"))
        try:
            proof = jwt.decode(str(body.get("verifyToken") or ""), config.jwt_secret, algorithms=["HS256"])
        except jwt.PyJWTError:
            proof = {}
        if not phone or proof.get("purpose") != "join" or proof.get("phone") != phone:
            return fail(401, "Please verify your mobile number again.")

        errors, data = validate_join(body)
        if errors:
            return fail(400, next(iter(errors.values())), errors=errors)

        applicant = {**data, "phone": phone, "consent": True, "phoneVerified": True}
        applicant_id = await store.create_applicant(applicant)
        if not applicant_id:
            return fail(409, "This mobile number is already registered with us.")

        mail = await send_mails(applicant)
        if mail["error"]:
            print("Mail problem:", mail["error"])
        await store.set_mail_status(applicant_id, mail)
        return {"ok": True}

    return router

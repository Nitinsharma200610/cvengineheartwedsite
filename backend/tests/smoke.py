"""Run from backend/:  python -m tests.smoke   (uses fake database, SMS and email)"""
from types import SimpleNamespace

from fastapi.testclient import TestClient

from app.db import now
from app.main import create_app


class Store:
    def __init__(self):
        self.otps, self.people = {}, {}

    async def save_otp(self, p, s, e):
        self.otps[p] = {"sessionId": s, "attempts": 0, "lastSentAt": now(), "expiresAt": e}

    async def get_otp(self, p):
        return self.otps.get(p)

    async def add_attempt(self, p):
        self.otps[p]["attempts"] += 1
        return self.otps[p]["attempts"]

    async def delete_otp(self, p):
        self.otps.pop(p, None)

    async def find_applicant(self, p):
        return self.people.get(p)

    async def create_applicant(self, d):
        if d["phone"] in self.people:
            return None
        self.people[d["phone"]] = d
        return d["phone"]

    async def set_mail_status(self, _id, _mail):
        pass


class Otp:
    async def send(self, _phone):
        return "session"

    async def verify(self, _session, code):
        return code == "123456"


async def send_mails(_a):
    return {"error": ""}


config = SimpleNamespace(client_origins=[], docs_enabled=True, jwt_secret="x" * 32)
client = TestClient(create_app(config, Store(), Otp(), send_mails))
phone = {"phone": "9876543210"}

assert client.get("/api/health").json() == {"ok": True}
assert client.get("/docs").status_code == 200
assert client.post("/api/otp/send", json={"phone": "123"}).status_code == 400
assert client.post("/api/otp/send", json=phone).json() == {"ok": True, "cooldown": 120}
assert client.post("/api/otp/send", json=phone).status_code == 429
assert client.post("/api/otp/verify", json={**phone, "otp": "000000"}).status_code == 400
token = client.post("/api/otp/verify", json={**phone, "otp": "123456"}).json()["token"]
form = {**phone, "verifyToken": token, "name": "Test User", "email": "t@example.com", "role": "Tester", "consent": True}
assert client.post("/api/join", json={**form, "verifyToken": "bad"}).status_code == 401
assert client.post("/api/join", json={**form, "consent": False}).status_code == 400
assert client.post("/api/join", json=form).status_code == 201
assert client.post("/api/join", json=form).status_code == 409
assert client.post("/api/otp/send", json=phone).status_code == 409
print("All checks passed.")

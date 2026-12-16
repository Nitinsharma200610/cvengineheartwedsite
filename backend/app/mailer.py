"""Sends the admin mail and the confirmation mail."""
import asyncio
import smtplib
from email.message import EmailMessage
from pathlib import Path

from .emails import admin_html, user_html

LOGO = Path(__file__).resolve().parent.parent / "assets" / "cv-logo.png"


def smtp_login(config):
    if config.smtp_port == 465:
        server = smtplib.SMTP_SSL(config.smtp_host, config.smtp_port, timeout=20)
    else:
        server = smtplib.SMTP(config.smtp_host, config.smtp_port, timeout=20)
        server.starttls()
    server.login(config.smtp_user, config.smtp_pass)
    return server


def _message(config, to, subject, text, html, reply_to=None):
    msg = EmailMessage()
    msg["From"], msg["To"], msg["Subject"] = config.mail_from, to, " ".join(subject.split())
    if reply_to:
        msg["Reply-To"] = reply_to
    msg.set_content(text)
    msg.add_alternative(html, subtype="html")
    return msg


def _send_all(config, a):
    admin = _message(
        config, config.admin_email, f"New project application: {a['name']} ({a['role']})",
        f"Name: {a['name']}\nPhone: +91 {a['phone']}\nEmail: {a['email']}\nJoining as: {a['role']}\nMessage: {a['message'] or '-'}",
        admin_html(a), reply_to=a["email"])
    user = _message(
        config, a["email"], "We received your request to join CVengine HeartMonitor",
        f"Hi {a['name']}, thanks for your interest. Our team will contact you soon.\n\n{config.website_url}\n\nTeam CV ENGINE",
        user_html(a, config.website_url))
    user.get_payload()[1].add_related(LOGO.read_bytes(), "image", "png", cid="<cvlogo>")

    status = {"adminSent": False, "userSent": False, "error": ""}
    for key, msg in (("adminSent", admin), ("userSent", user)):
        try:
            with smtp_login(config) as server:
                server.send_message(msg)
            status[key] = True
        except Exception as error:
            status["error"] = f"{status['error']} {error}".strip()[:300]
    return status


def create_mailer(config):
    async def send_mails(applicant):
        return await asyncio.to_thread(_send_all, config, applicant)

    return send_mails

"""Every setting comes from backend/.env"""
import os
import re
import sys
from pathlib import Path
from types import SimpleNamespace

from dotenv import load_dotenv

load_dotenv(Path(__file__).resolve().parent.parent / ".env")

REQUIRED = [
    "CLIENT_ORIGIN", "WEBSITE_URL", "MONGODB_URI", "TWOFACTOR_BASE_URL", "TWOFACTOR_API_KEY",
    "SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "MAIL_FROM", "ADMIN_EMAIL", "JWT_SECRET",
]


def is_missing(value):
    return not value or bool(re.search(r"^(your_|change_this)|YOUR_|xxxxx|yourname@|admin@yourcompany", value, re.I))


def load_config():
    missing = [key for key in REQUIRED if is_missing(os.getenv(key))]
    if missing:
        sys.exit(f"Fill these in backend/.env: {', '.join(missing)}")
    env = os.environ
    if len(env["JWT_SECRET"]) < 24:
        sys.exit("JWT_SECRET must be at least 24 characters long.")

    return SimpleNamespace(
        port=int(env.get("PORT", "5000")),
        client_origins=[o.strip().rstrip("/") for o in env["CLIENT_ORIGIN"].split(",") if o.strip()],
        website_url=env["WEBSITE_URL"],
        trust_proxy=env.get("TRUST_PROXY") == "1",
        docs_enabled=env.get("DOCS_ENABLED") == "true",
        jwt_secret=env["JWT_SECRET"],
        mongo_uri=env["MONGODB_URI"],
        twofactor_url=env["TWOFACTOR_BASE_URL"].rstrip("/"),
        twofactor_key=env["TWOFACTOR_API_KEY"],
        twofactor_template=env.get("TWOFACTOR_TEMPLATE", ""),
        smtp_host=env["SMTP_HOST"],
        smtp_port=int(env["SMTP_PORT"]),
        smtp_user=env["SMTP_USER"],
        smtp_pass=env["SMTP_PASS"],
        mail_from=env["MAIL_FROM"],
        admin_email=env["ADMIN_EMAIL"],
    )

"""Tests your backend/.env step by step:  python check.py"""
import os

import httpx
from pymongo import MongoClient

from app.config import REQUIRED, is_missing, load_config
from app.mailer import smtp_login

missing = [key for key in REQUIRED if is_missing(os.getenv(key))]
for key in REQUIRED:
    print("  ✖" if key in missing else "  ✔", key)
if missing:
    raise SystemExit("Fill the ✖ values in backend/.env and run again.")

config = load_config()


def mongo():
    MongoClient(config.mongo_uri, serverSelectionTimeoutMS=9000).admin.command("ping")


def sms():
    body = httpx.get(f"{config.twofactor_url}/{config.twofactor_key}/BAL/SMS", timeout=10).json()
    if body.get("Status") != "Success":
        raise RuntimeError(body.get("Details"))
    print("    SMS balance:", body.get("Details"))


def mail():
    smtp_login(config).quit()


for name, test in (("MongoDB", mongo), ("2Factor", sms), ("Email", mail)):
    try:
        test()
        print("  ✔", name, "works")
    except Exception as error:
        # the error class only for 2Factor, its URL contains the API key
        print("  ✖", name, "failed:", type(error).__name__ if name == "2Factor" else str(error)[:200])

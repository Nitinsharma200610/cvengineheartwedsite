"""Remove applicants so they can register again:  python delete_user.py 9876543210 9123456780"""
import os
import sys

from pymongo import MongoClient

import app.config  # noqa: F401  (loads .env)
from app.validate import normalize_phone

phones = [p for p in map(normalize_phone, sys.argv[1:]) if p]
if not phones:
    sys.exit("Usage: python delete_user.py 9876543210")

db = MongoClient(os.environ["MONGODB_URI"]).get_default_database(default="test")
query = {"phone": {"$in": phones}}
count = db.applicants.delete_many(query).deleted_count
db.otpsessions.delete_many(query)
print(f'Database "{db.name}": removed {count} applicant(s)')

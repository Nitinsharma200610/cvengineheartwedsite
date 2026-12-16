"""MongoDB: 'applicants' holds the people, 'otpsessions' holds short-lived OTP data."""
from datetime import datetime, timezone

from pymongo import AsyncMongoClient, ReturnDocument
from pymongo.errors import DuplicateKeyError


def now():
    return datetime.now(timezone.utc)


class MongoStore:
    def __init__(self, uri):
        self.client = AsyncMongoClient(uri, serverSelectionTimeoutMS=15000, tz_aware=True)
        self.db = self.client.get_default_database(default="test")

    async def setup(self):
        await self.db.applicants.create_index("phone", unique=True)
        await self.db.otpsessions.create_index("phone", unique=True)
        await self.db.otpsessions.create_index("expiresAt", expireAfterSeconds=0)

    async def save_otp(self, phone, session_id, expires_at):
        doc = {"phone": phone, "sessionId": session_id, "attempts": 0, "lastSentAt": now(), "expiresAt": expires_at}
        await self.db.otpsessions.replace_one({"phone": phone}, doc, upsert=True)

    async def get_otp(self, phone):
        return await self.db.otpsessions.find_one({"phone": phone})

    async def add_attempt(self, phone):
        doc = await self.db.otpsessions.find_one_and_update(
            {"phone": phone}, {"$inc": {"attempts": 1}}, return_document=ReturnDocument.AFTER)
        return doc["attempts"] if doc else 0

    async def delete_otp(self, phone):
        await self.db.otpsessions.delete_one({"phone": phone})

    async def find_applicant(self, phone):
        return await self.db.applicants.find_one({"phone": phone}, {"_id": 1})

    async def create_applicant(self, data):
        """Returns the new id, or None if the phone is already registered."""
        try:
            result = await self.db.applicants.insert_one({**data, "createdAt": now(), "updatedAt": now()})
        except DuplicateKeyError:
            return None
        return result.inserted_id

    async def set_mail_status(self, applicant_id, mail):
        await self.db.applicants.update_one({"_id": applicant_id}, {"$set": {"mail": mail}})

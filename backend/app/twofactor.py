"""2Factor.in OTP: send a code, then check what the user typed."""
from urllib.parse import quote

import httpx


class TwoFactor:
    def __init__(self, config):
        self.base = f"{config.twofactor_url}/{config.twofactor_key}/SMS"
        self.template = config.twofactor_template

    async def _call(self, url):
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.get(url)
        try:
            return response.json()
        except ValueError:
            return {}

    async def send(self, phone):
        """Returns the session id, or None if 2Factor refused."""
        template = f"/{quote(self.template, safe='')}" if self.template else ""
        body = await self._call(f"{self.base}/{phone}/AUTOGEN{template}")
        if body.get("Status") == "Success" and body.get("Details"):
            return str(body["Details"])
        print("2Factor send error:", body.get("Details"))
        return None

    async def verify(self, session_id, code):
        body = await self._call(f"{self.base}/VERIFY/{quote(session_id, safe='')}/{quote(code, safe='')}")
        return body.get("Status") == "Success"

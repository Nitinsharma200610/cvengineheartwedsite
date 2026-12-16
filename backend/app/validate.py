import re

ROLES = ["Software developer", "Doctor or medical advisor", "Tester", "Researcher", "Investor or partner", "Other"]
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")


def normalize_phone(value):
    """Accepts 9876543210, +91 98765 43210, 09876543210 and returns 10 digits, or None."""
    if not isinstance(value, (str, int)):
        return None
    d = re.sub(r"[\s\-().]", "", str(value))
    if d.startswith("+91"):
        d = d[3:]
    elif d.startswith("0091"):
        d = d[4:]
    elif len(d) == 12 and d.startswith("91"):
        d = d[2:]
    elif len(d) == 11 and d.startswith("0"):
        d = d[1:]
    return d if re.fullmatch(r"[6-9][0-9]{9}", d) else None


def _clean(value, limit):
    return re.sub(r"[\x00-\x1f\x7f]", " ", value).strip()[:limit] if isinstance(value, str) else ""


def validate_join(body):
    message = body.get("message")
    data = {
        "name": _clean(body.get("name"), 80),
        "email": _clean(body.get("email"), 120).lower(),
        "organisation": _clean(body.get("organisation"), 120),
        "role": _clean(body.get("role"), 60),
        "message": message.replace("\x00", "").strip()[:1000] if isinstance(message, str) else "",
    }
    errors = {}
    if len(data["name"]) < 2:
        errors["name"] = "Enter your full name."
    if not EMAIL_RE.match(data["email"]):
        errors["email"] = "Enter a valid email address."
    if data["role"] not in ROLES:
        errors["role"] = "Choose how you would like to join."
    if body.get("consent") is not True:
        errors["consent"] = "Please agree to be contacted."
    return errors, data

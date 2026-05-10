"""Backend API tests for Trapmarlian site."""
import os
import uuid
import pytest
import requests
from dotenv import load_dotenv
from pathlib import Path

# Load frontend .env to get the public BASE_URL the user-facing app uses
load_dotenv(Path(__file__).parent.parent.parent / "frontend" / ".env")
BASE_URL = os.environ["REACT_APP_BACKEND_URL"].rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root ----------
class TestRoot:
    def test_root_message(self, session):
        r = session.get(f"{API}/")
        assert r.status_code == 200
        body = r.json()
        assert "message" in body
        assert "live" in body["message"].lower()


# ---------- Artist ----------
class TestArtist:
    def test_artist_payload(self, session):
        r = session.get(f"{API}/artist")
        assert r.status_code == 200
        d = r.json()
        assert d["name"] == "TRAPMARLIAN"
        assert isinstance(d.get("discography"), list)
        assert len(d["discography"]) >= 8
        assert isinstance(d.get("links"), dict)
        for k in ("apple_music", "audiomack", "shazam"):
            assert k in d["links"]


# ---------- Newsletter ----------
class TestNewsletter:
    def test_invalid_email_422(self, session):
        r = session.post(f"{API}/newsletter", json={"email": "not-an-email"})
        assert r.status_code == 422

    def test_signup_and_idempotent(self, session):
        email = f"TEST_{uuid.uuid4().hex[:8]}@example.com"
        r1 = session.post(f"{API}/newsletter", json={"email": email})
        assert r1.status_code == 200, r1.text
        rec1 = r1.json()
        assert rec1["email"] == email
        assert "id" in rec1
        assert rec1["source"] == "newsletter_modal"

        # Idempotent — same email again returns same record (no error)
        r2 = session.post(f"{API}/newsletter", json={"email": email})
        assert r2.status_code == 200
        rec2 = r2.json()
        assert rec2["id"] == rec1["id"]
        assert rec2["email"] == email

    def test_count_returns_int(self, session):
        r = session.get(f"{API}/newsletter/count")
        assert r.status_code == 200
        d = r.json()
        assert "count" in d
        assert isinstance(d["count"], int)
        assert d["count"] >= 0


# ---------- Contact ----------
class TestContact:
    def test_missing_message_422(self, session):
        r = session.post(f"{API}/contact", json={
            "name": "TEST_user",
            "email": "test@example.com",
        })
        assert r.status_code == 422

    def test_create_and_persists(self, session):
        unique = uuid.uuid4().hex[:8]
        payload = {
            "name": f"TEST_user_{unique}",
            "email": f"TEST_{unique}@example.com",
            "subject": "booking",
            "message": f"TEST message {unique}",
        }
        r = session.post(f"{API}/contact", json=payload)
        assert r.status_code == 200, r.text
        msg = r.json()
        assert "id" in msg
        assert msg["name"] == payload["name"]
        assert msg["email"] == payload["email"]
        assert msg["subject"] == "booking"
        assert msg["message"] == payload["message"]

        # GET — verify persistence
        rl = session.get(f"{API}/contact?limit=200")
        assert rl.status_code == 200
        rows = rl.json()
        assert any(row["id"] == msg["id"] for row in rows), \
            "Created contact message not found in GET /api/contact"

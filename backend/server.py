from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Trapmarlian Official Site API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ----- Models -----
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class NewsletterSignup(BaseModel):
    email: EmailStr
    source: Optional[str] = "newsletter_modal"


class NewsletterRecord(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    source: str = "newsletter_modal"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    email: EmailStr
    subject: Optional[str] = Field(default="general", max_length=80)
    message: str = Field(..., min_length=1, max_length=4000)


class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str = "general"
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ----- Routes -----
@api_router.get("/")
async def root():
    return {"message": "Trapmarlian API live."}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    rows = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for r in rows:
        if isinstance(r.get('timestamp'), str):
            r['timestamp'] = datetime.fromisoformat(r['timestamp'])
    return rows


@api_router.post("/newsletter", response_model=NewsletterRecord)
async def newsletter_signup(payload: NewsletterSignup):
    existing = await db.newsletter.find_one({"email": payload.email}, {"_id": 0})
    if existing:
        # Idempotent: return the existing record
        if isinstance(existing.get('created_at'), str):
            existing['created_at'] = datetime.fromisoformat(existing['created_at'])
        return NewsletterRecord(**existing)

    record = NewsletterRecord(email=payload.email, source=payload.source or "newsletter_modal")
    doc = record.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.newsletter.insert_one(doc)
    return record


@api_router.get("/newsletter/count")
async def newsletter_count():
    count = await db.newsletter.count_documents({})
    return {"count": count}


@api_router.post("/contact", response_model=ContactMessage)
async def contact_create(payload: ContactMessageCreate):
    msg = ContactMessage(**payload.model_dump())
    doc = msg.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    return msg


@api_router.get("/contact", response_model=List[ContactMessage])
async def contact_list(limit: int = 50):
    rows = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    for r in rows:
        if isinstance(r.get('created_at'), str):
            r['created_at'] = datetime.fromisoformat(r['created_at'])
    return rows


# Static "artist content" endpoint so the frontend can pull a single canonical source.
@api_router.get("/artist")
async def get_artist():
    return {
        "name": "TRAPMARLIAN",
        "tagline": "Trap. Afro. Concrete poetry from the underground.",
        "bio": (
            "Trapmarlian is a contemporary trap and afro-beat recording artist whose catalog "
            "moves between hard 808 minimalism and melodic afro-leaning grooves. Active "
            "throughout the 2020s, he has built a reputation on raw, atmospheric records "
            "released as singles, EPs and full-length projects \u2014 sometimes appearing under "
            "the alias AGRABAH \u2014 with a distinct, cinematic edge that bridges street pop and "
            "alt\u2011trap."
        ),
        "aliases": ["AGRABAH"],
        "genres": ["Trap", "Afro-Beat", "Alt-Trap", "Street Pop"],
        "based_in": "Lagos / Worldwide",
        "discography": [
            {"title": "Run up the south", "year": 2026, "type": "Single",
             "feature": "feat. Trapmarlian & Damzy", "platform": "Apple Music"},
            {"title": "Rollies", "year": 2024, "type": "Single",
             "feature": "Westgocrazy feat. Sardony X & Trapmarlian", "platform": "Shazam"},
            {"title": "TREAZONSZN", "year": 2024, "type": "Single", "platform": "Apple Music"},
            {"title": "Numb", "year": 2024, "type": "Single", "platform": "Apple Music"},
            {"title": "Sober", "year": 2023, "type": "Single", "platform": "Apple Music"},
            {"title": "Paroxysm", "year": 2023, "type": "Single", "platform": "Apple Music"},
            {"title": "Lethal", "year": 2023, "type": "Single", "feature": "as AGRABAH",
             "platform": "Apple Music / Shazam"},
            {"title": "Racoon City", "year": 2023, "type": "EP", "platform": "Apple Music / Audiomack",
             "tracks": ["Racoon City", "Stygian", "Yolo", "Plagued", "Snooze $ Lost"]},
            {"title": "Hearts on Ice", "year": 2020, "type": "Album", "platform": "Audiomack"},
        ],
        "links": {
            "apple_music": "https://music.apple.com/us/artist/trapmarlian/1516247772",
            "audiomack": "https://audiomack.com/trapmarlian",
            "shazam": "https://www.shazam.com/artist/trapmarlian",
        },
    }


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

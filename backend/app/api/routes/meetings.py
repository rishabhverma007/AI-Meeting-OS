"""Meeting management API routes — CRUD, transcripts, summaries."""

from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.auth.middleware import get_current_user

router = APIRouter()


class MeetingCreate(BaseModel):
    title: str
    description: Optional[str] = None
    scheduled_at: Optional[datetime] = None
    platform: Optional[str] = None
    platform_url: Optional[str] = None
    participants: list[dict] = []
    tags: list[str] = []


class MeetingUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    tags: Optional[list[str]] = None
    is_favorite: Optional[bool] = None


MEETINGS_DB = {}  # In-memory store for demo


@router.get("/")
async def list_meetings(
    status: Optional[str] = Query(None),
    limit: int = Query(20, le=100),
    offset: int = Query(0, ge=0),
    user: dict = Depends(get_current_user),
):
    """List all meetings for the current user."""
    meetings = list(MEETINGS_DB.values())
    if status:
        meetings = [m for m in meetings if m.get("status") == status]
    meetings.sort(key=lambda m: m.get("created_at", ""), reverse=True)
    return {
        "meetings": meetings[offset:offset + limit],
        "total": len(meetings),
        "limit": limit,
        "offset": offset,
    }


@router.post("/")
async def create_meeting(
    request: MeetingCreate,
    user: dict = Depends(get_current_user),
):
    """Create a new meeting."""
    import uuid
    meeting_id = str(uuid.uuid4())
    meeting = {
        "id": meeting_id,
        "user_id": user.get("user_id"),
        "title": request.title,
        "description": request.description,
        "status": "scheduled",
        "platform": request.platform,
        "platform_url": request.platform_url,
        "scheduled_at": request.scheduled_at.isoformat() if request.scheduled_at else None,
        "participants": request.participants,
        "tags": request.tags,
        "is_favorite": False,
        "created_at": datetime.utcnow().isoformat(),
        "updated_at": datetime.utcnow().isoformat(),
    }
    MEETINGS_DB[meeting_id] = meeting
    return meeting


@router.get("/{meeting_id}")
async def get_meeting(
    meeting_id: str,
    user: dict = Depends(get_current_user),
):
    """Get a specific meeting by ID."""
    meeting = MEETINGS_DB.get(meeting_id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")
    return meeting


@router.patch("/{meeting_id}")
async def update_meeting(
    meeting_id: str,
    request: MeetingUpdate,
    user: dict = Depends(get_current_user),
):
    """Update a meeting."""
    meeting = MEETINGS_DB.get(meeting_id)
    if not meeting:
        raise HTTPException(status_code=404, detail="Meeting not found")

    update_data = request.model_dump(exclude_none=True)
    meeting.update(update_data)
    meeting["updated_at"] = datetime.utcnow().isoformat()
    MEETINGS_DB[meeting_id] = meeting
    return meeting


@router.delete("/{meeting_id}")
async def delete_meeting(
    meeting_id: str,
    user: dict = Depends(get_current_user),
):
    """Delete a meeting."""
    if meeting_id not in MEETINGS_DB:
        raise HTTPException(status_code=404, detail="Meeting not found")
    del MEETINGS_DB[meeting_id]
    return {"message": "Meeting deleted"}


@router.get("/{meeting_id}/transcript")
async def get_transcript(
    meeting_id: str,
    user: dict = Depends(get_current_user),
):
    """Get the full transcript for a meeting."""
    return {"transcripts": [], "meeting_id": meeting_id}


@router.get("/{meeting_id}/summary")
async def get_summary(
    meeting_id: str,
    user: dict = Depends(get_current_user),
):
    """Get the AI-generated summary for a meeting."""
    return {
        "meeting_id": meeting_id,
        "executive_summary": "No summary available yet.",
        "key_points": [],
        "decisions": [],
        "action_items": [],
    }

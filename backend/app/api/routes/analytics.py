"""Analytics and insights API routes."""

from fastapi import APIRouter, Depends, Query
from datetime import datetime, timedelta
from app.auth.middleware import get_current_user

router = APIRouter()


@router.get("/overview")
async def get_overview(
    user: dict = Depends(get_current_user),
):
    """Get analytics overview for the current user."""
    return {
        "total_meetings": 42,
        "total_duration_minutes": 1560,
        "total_action_items": 128,
        "completed_action_items": 89,
        "weekly_trend": [
            {"date": "2024-01-01", "meetings": 3, "duration": 120},
            {"date": "2024-01-02", "meetings": 5, "duration": 200},
            {"date": "2024-01-03", "meetings": 2, "duration": 90},
            {"date": "2024-01-04", "meetings": 4, "duration": 160},
            {"date": "2024-01-05", "meetings": 6, "duration": 240},
        ],
        "topics": [
            {"topic": "Product Development", "count": 15},
            {"topic": "Strategy", "count": 10},
            {"topic": "Design Review", "count": 8},
            {"topic": "Sprint Planning", "count": 7},
        ],
        "sentiment_trend": 0.75,
        "productivity_score": 82,
    }


@router.get("/meetings")
async def get_meeting_analytics(
    meeting_id: str = Query(...),
    user: dict = Depends(get_current_user),
):
    """Get detailed analytics for a specific meeting."""
    return {
        "meeting_id": meeting_id,
        "speaking_time_per_speaker": {
            "Alice": {"duration": 420, "percentage": 35},
            "Bob": {"duration": 360, "percentage": 30},
            "Charlie": {"duration": 300, "percentage": 25},
        },
        "total_words": 2400,
        "words_per_minute": 145,
        "speaker_turns": 48,
        "average_sentiment": 0.72,
        "productivity_score": 78,
        "keywords": ["product launch", "timeline", "budget", "team", "milestones"],
    }


@router.get("/weekly")
async def get_weekly_analytics(
    weeks: int = Query(4, le=12),
    user: dict = Depends(get_current_user),
):
    """Get weekly analytics for the past N weeks."""
    today = datetime.utcnow()
    weeks_data = []
    for i in range(weeks):
        week_start = today - timedelta(weeks=i, days=today.weekday())
        week_end = week_start + timedelta(days=6)
        weeks_data.append({
            "week_start": week_start.strftime("%Y-%m-%d"),
            "week_end": week_end.strftime("%Y-%m-%d"),
            "meeting_count": 5 - i,
            "total_duration_minutes": 200 - (i * 20),
            "action_items_created": 15 - i,
            "action_items_completed": 12 - i,
            "productivity_score": 80 + (i * 2),
        })
    return {"weekly_data": weeks_data, "total_weeks": weeks}

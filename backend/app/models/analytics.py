"""Analytics models — metrics, insights, and productivity tracking."""

import uuid
from datetime import datetime, date
from sqlalchemy import String, Float, Integer, Boolean, DateTime, ForeignKey, Date
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy.dialects.postgresql import UUID, JSONB
from app.db.database import Base


class MeetingMetrics(Base):
    __tablename__ = "meeting_metrics"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    meeting_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("meetings.id"), nullable=False, unique=True)

    # Speaking metrics
    total_speaking_time_seconds: Mapped[float | None] = mapped_column(Float, default=0)
    speaking_time_per_speaker: Mapped[dict | None] = mapped_column(JSONB, nullable=True, default=dict)
    words_per_minute: Mapped[float | None] = mapped_column(Float, nullable=True)
    speaker_turns: Mapped[int | None] = mapped_column(Integer, default=0)

    # Content metrics
    total_words: Mapped[int | None] = mapped_column(Integer, default=0)
    unique_words: Mapped[int | None] = mapped_column(Integer, nullable=True)
    keyword_frequency: Mapped[dict | None] = mapped_column(JSONB, nullable=True, default=dict)
    topics_discussed: Mapped[list | None] = mapped_column(JSONB, nullable=True, default=list)

    # Sentiment
    average_sentiment: Mapped[float | None] = mapped_column(Float, nullable=True)
    sentiment_timeline: Mapped[list | None] = mapped_column(JSONB, nullable=True, default=list)

    # Productivity
    productivity_score: Mapped[float | None] = mapped_column(Float, nullable=True)
    action_item_count: Mapped[int | None] = mapped_column(Integer, default=0)
    decision_count: Mapped[int | None] = mapped_column(Integer, default=0)
    question_count: Mapped[int | None] = mapped_column(Integer, default=0)

    # Engagement
    engagement_score: Mapped[float | None] = mapped_column(Float, nullable=True)
    interruptions_count: Mapped[int | None] = mapped_column(Integer, default=0)
    long_pauses_seconds: Mapped[float | None] = mapped_column(Float, nullable=True)

    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class WeeklyAnalytics(Base):
    __tablename__ = "weekly_analytics"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    week_start: Mapped[date] = mapped_column(Date, nullable=False)
    week_end: Mapped[date] = mapped_column(Date, nullable=False)

    meeting_count: Mapped[int] = mapped_column(Integer, default=0)
    total_duration_minutes: Mapped[float] = mapped_column(Float, default=0)
    average_duration_minutes: Mapped[float] = mapped_column(Float, default=0)
    total_action_items: Mapped[int] = mapped_column(Integer, default=0)
    completed_action_items: Mapped[int] = mapped_column(Integer, default=0)
    top_topics: Mapped[list | None] = mapped_column(JSONB, nullable=True, default=list)
    productivity_trend: Mapped[float | None] = mapped_column(Float, nullable=True)
    most_active_day: Mapped[str | None] = mapped_column(String(20), nullable=True)

    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id: Mapped[uuid.UUID | None] = mapped_column(UUID(as_uuid=True), nullable=True)
    action: Mapped[str] = mapped_column(String(255), nullable=False)
    resource_type: Mapped[str] = mapped_column(String(100), nullable=False)
    resource_id: Mapped[str | None] = mapped_column(String(255), nullable=True)
    details: Mapped[dict | None] = mapped_column(JSONB, nullable=True)
    ip_address: Mapped[str | None] = mapped_column(String(50), nullable=True)
    user_agent: Mapped[str | None] = mapped_column(String(500), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, index=True)

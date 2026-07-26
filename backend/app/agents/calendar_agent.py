"""Calendar Agent — scheduling, calendar management, and reminders."""

from typing import AsyncGenerator, Optional
from datetime import datetime
from app.agents.base import BaseAgent, AgentContext, ToolResult, TaskType


class CalendarAgent(BaseAgent):
    """Calendar management for scheduling meetings and managing events."""

    def __init__(self):
        super().__init__(
            name="Calendar Agent",
            agent_type="calendar",
            description="Calendar management for scheduling meetings and managing events",
        )

    async def execute(self, prompt: str, context: Optional[AgentContext] = None, stream: bool = False):
        if context:
            self.context = context

        system_prompt = (
            "You are the MeetingMind Calendar Agent. You help with:\n"
            "1. Scheduling and rescheduling meetings\n"
            "2. Finding available time slots\n"
            "3. Managing calendar events\n"
            "4. Setting reminders and follow-ups\n"
            "5. Coordinating with calendar integrations\n\n"
            "Be precise with dates, times, and timezones."
        )

        messages = [{"role": "system", "content": system_prompt}]
        messages.append({"role": "user", "content": prompt})

        if stream:
            return self._stream_response(messages, TaskType.ANALYSIS)
        result = await self.router.chat(messages, task=TaskType.ANALYSIS)
        return result if isinstance(result, str) else ""

    async def plan(self, task: str) -> list[dict]:
        return [
            {"step": 1, "action": "check_calendar", "description": "Check calendar availability"},
            {"step": 2, "action": "find_slots", "description": "Find available time slots"},
            {"step": 3, "action": "schedule", "description": "Create or update calendar events"},
            {"step": 4, "action": "confirm", "description": "Send confirmation and reminders"},
        ]

    def _get_tools(self):
        return {
            "check_availability": self._check_availability,
            "create_event": self._create_event,
            "list_events": self._list_events,
        }

    async def _check_availability(self, date: str) -> ToolResult:
        return ToolResult(success=True, output=f"Checked availability for {date}")

    async def _create_event(self, title: str, start_time: str, duration_minutes: int) -> ToolResult:
        return ToolResult(success=True, output=f"Created event: {title}")

    async def _list_events(self, start_date: str, end_date: str) -> ToolResult:
        return ToolResult(success=True, output=f"Events from {start_date} to {end_date}")

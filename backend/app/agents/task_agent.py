"""Task Agent — action item extraction, tracking, and management."""

from typing import AsyncGenerator, Optional
from app.agents.base import BaseAgent, AgentContext, ToolResult, TaskType


class TaskAgent(BaseAgent):
    """Action item extraction and task management specialist."""

    def __init__(self):
        super().__init__(
            name="Task Agent",
            agent_type="task",
            description="Action item extraction and task management specialist",
        )

    async def execute(self, prompt: str, context: Optional[AgentContext] = None, stream: bool = False):
        if context:
            self.context = context

        system_prompt = (
            "You are the MeetingMind Task Agent. You extract and manage:\n"
            "1. Action items from conversations and meetings\n"
            "2. Task assignments with clear owners\n"
            "3. Deadlines and priority levels\n"
            "4. Dependencies between tasks\n"
            "5. Progress tracking and status updates\n\n"
            "Be precise about who, what, and when."
        )

        messages = [{"role": "system", "content": system_prompt}]
        messages.append({"role": "user", "content": prompt})

        if stream:
            return self._stream_response(messages, TaskType.EXTRACTION)
        result = await self.router.chat(messages, task=TaskType.EXTRACTION)
        return result if isinstance(result, str) else ""

    async def plan(self, task: str) -> list[dict]:
        return [
            {"step": 1, "action": "extract", "description": "Extract tasks and action items"},
            {"step": 2, "action": "assign", "description": "Identify assignees and owners"},
            {"step": 3, "action": "prioritize", "description": "Set priority and deadlines"},
            {"step": 4, "action": "track", "description": "Set up tracking and reminders"},
        ]

    async def extract_action_items(self, text: str) -> list[dict]:
        """Extract action items from meeting text."""
        result = await self.execute(f"Extract all action items from this text with assignees and deadlines:\n\n{text}")
        return [{"text": str(result), "assignee": "", "priority": "medium"}]

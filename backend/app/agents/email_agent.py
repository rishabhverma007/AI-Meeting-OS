"""Email Agent — email composition, summarization, and management."""

from typing import AsyncGenerator, Optional
from app.agents.base import BaseAgent, AgentContext, ToolResult, TaskType


class EmailAgent(BaseAgent):
    """Email assistant for composing, summarizing, and managing emails."""

    def __init__(self):
        super().__init__(
            name="Email Agent",
            agent_type="email",
            description="Email assistant for composing, summarizing, and managing communications",
        )

    async def execute(self, prompt: str, context: Optional[AgentContext] = None, stream: bool = False):
        if context:
            self.context = context

        system_prompt = (
            "You are the MeetingMind Email Agent. You help with:\n"
            "1. Composing professional emails\n"
            "2. Summarizing email threads\n"
            "3. Drafting follow-up emails after meetings\n"
            "4. Organizing email communications\n"
            "5. Writing meeting invitations and reminders\n\n"
            "Be professional, clear, and concise."
        )

        messages = [{"role": "system", "content": system_prompt}]
        messages.append({"role": "user", "content": prompt})

        if stream:
            return self._stream_response(messages, TaskType.CREATIVE)
        result = await self.router.chat(messages, task=TaskType.CREATIVE)
        return result if isinstance(result, str) else ""

    async def plan(self, task: str) -> list[dict]:
        return [
            {"step": 1, "action": "understand_context", "description": "Understand email context and purpose"},
            {"step": 2, "action": "draft", "description": "Draft the email content"},
            {"step": 3, "action": "review", "description": "Review and refine tone and clarity"},
            {"step": 4, "action": "finalize", "description": "Finalize the email"},
        ]

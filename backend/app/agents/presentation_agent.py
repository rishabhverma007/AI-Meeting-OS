"""Presentation Agent — slide deck generation and design."""

from typing import AsyncGenerator, Optional
from app.agents.base import BaseAgent, AgentContext, ToolResult, TaskType


class PresentationAgent(BaseAgent):
    """Presentation specialist for creating slide decks and presentations."""

    def __init__(self):
        super().__init__(
            name="Presentation Agent",
            agent_type="presentation",
            description="Presentation specialist for creating slide decks, outlines, and visual content",
        )

    async def execute(self, prompt: str, context: Optional[AgentContext] = None, stream: bool = False):
        if context:
            self.context = context

        system_prompt = (
            "You are the MeetingMind Presentation Agent. You create:\n"
            "1. Professional slide deck outlines\n"
            "2. Presentation content and narratives\n"
            "3. Slide-by-slide content with speaker notes\n"
            "4. Visual design recommendations\n"
            "5. Data visualization suggestions\n\n"
            "Structure presentations for maximum impact and clarity."
        )

        messages = [{"role": "system", "content": system_prompt}]
        messages.append({"role": "user", "content": prompt})

        if stream:
            return self._stream_response(messages, TaskType.CREATIVE)
        result = await self.router.chat(messages, task=TaskType.CREATIVE)
        return result if isinstance(result, str) else ""

    async def plan(self, task: str) -> list[dict]:
        return [
            {"step": 1, "action": "outline", "description": "Create presentation outline"},
            {"step": 2, "action": "content", "description": "Generate slide content"},
            {"step": 3, "action": "visuals", "description": "Suggest visual elements and data viz"},
            {"step": 4, "action": "speaker_notes", "description": "Add speaker notes and talking points"},
        ]

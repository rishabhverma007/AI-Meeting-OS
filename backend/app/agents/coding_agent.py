"""Coding Agent — code generation, review, and technical assistance."""

from typing import AsyncGenerator, Optional
from app.agents.base import BaseAgent, AgentContext, ToolResult, TaskType


class CodingAgent(BaseAgent):
    """Technical coding assistant for code generation, review, and debugging."""

    def __init__(self):
        super().__init__(
            name="Coding Agent",
            agent_type="coding",
            description="Technical coding assistant for code generation, review, debugging, and architecture",
        )

    async def execute(self, prompt: str, context: Optional[AgentContext] = None, stream: bool = False):
        if context:
            self.context = context

        system_prompt = (
            "You are the MeetingMind Coding Agent. You excel at:\n"
            "1. Writing clean, production-ready code\n"
            "2. Code review and suggestions for improvement\n"
            "3. Debugging and identifying issues\n"
            "4. System architecture and design\n"
            "5. Technical documentation\n\n"
            "Provide code with explanations. Follow best practices and design patterns."
        )

        messages = [{"role": "system", "content": system_prompt}]
        messages.append({"role": "user", "content": prompt})

        if stream:
            return self._stream_response(messages, TaskType.CODE_GENERATION)
        result = await self.router.chat(messages, task=TaskType.CODE_GENERATION)
        return result if isinstance(result, str) else ""

    async def plan(self, task: str) -> list[dict]:
        return [
            {"step": 1, "action": "understand_requirements", "description": "Understand technical requirements"},
            {"step": 2, "action": "design_solution", "description": "Design the solution architecture"},
            {"step": 3, "action": "implement", "description": "Implement the solution"},
            {"step": 4, "action": "review", "description": "Review and optimize the code"},
        ]

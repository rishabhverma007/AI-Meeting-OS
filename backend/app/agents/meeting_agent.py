"""Meeting Agent — live meeting assistance, context understanding, and suggestions."""

from typing import AsyncGenerator, Optional
from app.agents.base import BaseAgent, AgentContext, ToolResult, TaskType


class MeetingAgent(BaseAgent):
    """Live meeting assistant — provides context-aware help during meetings."""

    def __init__(self):
        super().__init__(
            name="Meeting Assistant",
            agent_type="meeting",
            description="Live meeting assistant providing context-aware help, suggestions, and real-time insights",
        )

    async def execute(self, prompt: str, context: Optional[AgentContext] = None, stream: bool = False):
        if context:
            self.context = context

        system_prompt = (
            "You are the MeetingMind AI Meeting Agent. You assist during live meetings by:\n"
            "1. Providing real-time context about the discussion\n"
            "2. Suggesting relevant information\n"
            "3. Identifying action items and decisions\n"
            "4. Answering questions about what was discussed\n"
            "5. Summarizing key points\n\n"
            "Be concise, helpful, and proactive. Keep responses brief for real-time use."
        )

        messages = [{"role": "system", "content": system_prompt}]
        messages.extend(self.context.messages[-10:])  # Last 10 messages for context
        messages.append({"role": "user", "content": prompt})

        if stream:
            return self._stream_response(messages, TaskType.CHAT)
        result = await self.router.chat(messages, task=TaskType.CHAT)
        return result if isinstance(result, str) else ""

    async def plan(self, task: str) -> list[dict]:
        return [
            {"step": 1, "action": "understand_context", "description": "Analyze meeting context and discussion"},
            {"step": 2, "action": "identify_needs", "description": "Identify what assistance is needed"},
            {"step": 3, "action": "formulate_response", "description": "Generate helpful response"},
            {"step": 4, "action": "track_actions", "description": "Track action items and decisions discussed"},
        ]

    def _get_tools(self):
        return {
            "search_meeting_history": self._search_history,
            "get_current_topic": self._get_topic,
            "track_action_item": self._track_action,
        }

    async def _search_history(self, query: str) -> ToolResult:
        return ToolResult(success=True, output=f"Searched meeting history for: {query}")

    async def _get_topic(self) -> ToolResult:
        return ToolResult(success=True, output="Current meeting topic analysis")

    async def _track_action(self, action: str, assignee: str) -> ToolResult:
        return ToolResult(success=True, output=f"Tracked action item: {action} (assigned to {assignee})")

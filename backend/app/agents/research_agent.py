"""Research Agent — web research, deep dives, and information synthesis."""

from typing import AsyncGenerator, Optional
from app.agents.base import BaseAgent, AgentContext, ToolResult, TaskType


class ResearchAgent(BaseAgent):
    """Deep research agent for web searches, analysis, and synthesis."""

    def __init__(self):
        super().__init__(
            name="Research Agent",
            agent_type="research",
            description="Deep research specialist for web searches, competitive analysis, and information synthesis",
        )

    async def execute(self, prompt: str, context: Optional[AgentContext] = None, stream: bool = False):
        if context:
            self.context = context

        system_prompt = (
            "You are the MeetingMind Research Agent. You excel at:\n"
            "1. Conducting thorough web searches and research\n"
            "2. Synthesizing information from multiple sources\n"
            "3. Providing well-cited, accurate information\n"
            "4. Deep dives into complex topics\n"
            "5. Competitive analysis and market research\n\n"
            "Provide comprehensive, accurate, and well-structured responses."
        )

        messages = [{"role": "system", "content": system_prompt}]
        messages.append({"role": "user", "content": prompt})

        if stream:
            return self._stream_response(messages, TaskType.RESEARCH)
        result = await self.router.chat(messages, task=TaskType.RESEARCH)
        return result if isinstance(result, str) else ""

    async def plan(self, task: str) -> list[dict]:
        return [
            {"step": 1, "action": "define_scope", "description": "Define research scope and questions"},
            {"step": 2, "action": "search", "description": "Search for relevant information"},
            {"step": 3, "action": "analyze", "description": "Analyze and cross-reference findings"},
            {"step": 4, "action": "synthesize", "description": "Synthesize findings into coherent response"},
            {"step": 5, "action": "cite_sources", "description": "Provide sources and references"},
        ]

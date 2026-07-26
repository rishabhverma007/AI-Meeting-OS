"""Summary Agent — meeting summarization and note generation."""

from typing import AsyncGenerator, Optional
from app.agents.base import BaseAgent, AgentContext, ToolResult, TaskType


class SummaryAgent(BaseAgent):
    """Meeting summarization specialist for generating comprehensive meeting notes."""

    def __init__(self):
        super().__init__(
            name="Summary Agent",
            agent_type="summary",
            description="Meeting summarization specialist for generating executive summaries and notes",
        )

    async def execute(self, prompt: str, context: Optional[AgentContext] = None, stream: bool = False):
        if context:
            self.context = context

        system_prompt = (
            "You are the MeetingMind Summary Agent. You generate:\n"
            "1. Executive summaries (1-2 paragraphs)\n"
            "2. Detailed meeting notes with key points\n"
            "3. Action items with assignees\n"
            "4. Key decisions made during the meeting\n"
            "5. Risks and blockers identified\n"
            "6. Open questions and follow-ups\n"
            "7. Timeline and next steps\n\n"
            "Be concise, well-structured, and capture all critical information."
        )

        messages = [{"role": "system", "content": system_prompt}]
        messages.append({"role": "user", "content": prompt})

        if stream:
            return self._stream_response(messages, TaskType.SUMMARIZATION)
        result = await self.router.chat(messages, task=TaskType.SUMMARIZATION)
        return result if isinstance(result, str) else ""

    async def plan(self, task: str) -> list[dict]:
        return [
            {"step": 1, "action": "analyze_transcript", "description": "Analyze meeting transcript"},
            {"step": 2, "action": "extract_key_points", "description": "Extract key discussion points"},
            {"step": 3, "action": "identify_decisions", "description": "Identify decisions and action items"},
            {"step": 4, "action": "generate_summary", "description": "Generate structured summary"},
        ]

    async def generate_summary(self, transcript: str) -> dict:
        """Generate a structured meeting summary from a transcript."""
        prompt = (
            f"Generate a comprehensive meeting summary from this transcript:\n\n{transcript}\n\n"
            "Include: executive summary, key points, decisions, action items, risks, open questions, and next steps."
        )
        result = await self.execute(prompt)

        return {
            "executive_summary": result[:500] if isinstance(result, str) else "",
            "key_points": [],
            "decisions": [],
            "action_items": [],
            "risks": [],
            "open_questions": [],
        }

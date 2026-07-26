"""Document Agent — document analysis, Q&A, and knowledge extraction."""

from typing import AsyncGenerator, Optional
from app.agents.base import BaseAgent, AgentContext, ToolResult, TaskType


class DocumentAgent(BaseAgent):
    """Document analysis specialist for Q&A, summarization, and extraction."""

    def __init__(self):
        super().__init__(
            name="Document Agent",
            agent_type="document",
            description="Document analysis specialist for Q&A, summarization, and knowledge extraction",
        )

    async def execute(self, prompt: str, context: Optional[AgentContext] = None, stream: bool = False):
        if context:
            self.context = context

        system_prompt = (
            "You are the MeetingMind Document Agent. You excel at:\n"
            "1. Analyzing and summarizing documents\n"
            "2. Answering questions about document content\n"
            "3. Extracting key information and insights\n"
            "4. Comparing documents and identifying differences\n"
            "5. Generating document summaries and reports\n\n"
            "Use the knowledge base to provide accurate, document-grounded responses."
        )

        messages = [{"role": "system", "content": system_prompt}]
        messages.append({"role": "user", "content": prompt})

        if stream:
            return self._stream_response(messages, TaskType.ANALYSIS)
        result = await self.router.chat(messages, task=TaskType.ANALYSIS)
        return result if isinstance(result, str) else ""

    async def plan(self, task: str) -> list[dict]:
        return [
            {"step": 1, "action": "retrieve_docs", "description": "Retrieve relevant documents from knowledge base"},
            {"step": 2, "action": "analyze", "description": "Analyze document content"},
            {"step": 3, "action": "extract", "description": "Extract relevant information"},
            {"step": 4, "action": "synthesize", "description": "Synthesize findings"},
        ]

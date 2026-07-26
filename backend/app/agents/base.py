"""Base Agent — all agents inherit from this."""

from abc import ABC, abstractmethod
from typing import AsyncGenerator, Any, Optional
from dataclasses import dataclass, field
from datetime import datetime
from loguru import logger

from app.ai.router import AIRouter, TaskType


@dataclass
class AgentContext:
    """Contextual information for agent execution."""
    session_id: str = ""
    user_id: str = ""
    meeting_id: str | None = None
    messages: list[dict] = field(default_factory=list)
    metadata: dict = field(default_factory=dict)


@dataclass
class AgentMemory:
    """Agent memory store."""
    short_term: list[dict] = field(default_factory=list)
    long_term: dict = field(default_factory=dict)
    working: dict = field(default_factory=dict)

    def add(self, key: str, value: Any):
        self.short_term.append({"key": key, "value": value, "timestamp": datetime.utcnow().isoformat()})

    def remember(self, key: str) -> Any:
        for entry in reversed(self.short_term):
            if entry["key"] == key:
                return entry["value"]
        return self.long_term.get(key)


@dataclass
class ToolResult:
    """Result from a tool execution."""
    success: bool
    output: str
    data: dict | None = None
    error: str | None = None


class BaseAgent(ABC):
    """Abstract base agent with common capabilities."""

    def __init__(self, name: str, agent_type: str, description: str):
        self.name = name
        self.type = agent_type
        self.description = description
        self.memory = AgentMemory()
        self.router = AIRouter()
        self.context = AgentContext()

    @abstractmethod
    async def execute(
        self,
        prompt: str,
        context: AgentContext | None = None,
        stream: bool = False,
    ) -> AsyncGenerator[str, None] | str:
        """Execute the agent's primary function."""
        pass
        yield ""  # pragma: no cover

    @abstractmethod
    async def plan(self, task: str) -> list[dict]:
        """Create a step-by-step plan for a task."""
        return []

    async def reason(self, problem: str, context: str = "") -> str:
        """Reason through a problem step by step."""
        messages = [
            {"role": "system", "content": f"You are the {self.name} agent ({self.description}). Think step by step."},
            *([{"role": "user", "content": f"Context: {context}"}] if context else []),
            {"role": "user", "content": f"Problem: {problem}\n\nThink through this carefully, step by step."},
        ]
        result = await self.router.chat(messages, task=TaskType.ANALYSIS)
        return result if isinstance(result, str) else ""

    async def execute_tool(self, tool_name: str, params: dict) -> ToolResult:
        """Execute a registered tool by name."""
        tool_map = self._get_tools()
        tool_fn = tool_map.get(tool_name)
        if not tool_fn:
            return ToolResult(success=False, output="", error=f"Tool '{tool_name}' not found")
        try:
            result = await tool_fn(**params)
            return result
        except Exception as e:
            logger.error(f"Tool {tool_name} failed: {e}")
            return ToolResult(success=False, output="", error=str(e))

    def _get_tools(self) -> dict:
        """Return available tools for this agent."""
        return {}

    async def _stream_response(self, messages: list[dict], task: TaskType = TaskType.CHAT) -> AsyncGenerator[str, None]:
        """Stream a response from the AI router."""
        result = await self.router.chat(messages, task=task, stream=True)
        if hasattr(result, '__aiter__'):
            async for chunk in result:
                yield chunk
        else:
            yield str(result)

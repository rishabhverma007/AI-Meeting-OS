"""Abstract base class for all AI providers."""

from abc import ABC, abstractmethod
from typing import AsyncGenerator


class BaseAIProvider(ABC):
    """Base class for AI model providers."""

    @abstractmethod
    async def chat(
        self,
        messages: list[dict],
        model: str,
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> str:
        """Send a chat completion and return the response."""
        pass

    @abstractmethod
    async def chat_stream(
        self,
        messages: list[dict],
        model: str,
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> AsyncGenerator[str, None]:
        """Send a chat completion and stream the response."""
        pass
        yield ""  # pragma: no cover

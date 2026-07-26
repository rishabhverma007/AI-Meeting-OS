"""Anthropic Claude provider implementation."""

from typing import AsyncGenerator
from anthropic import AsyncAnthropic
from app.config import get_settings
from app.ai.providers.base import BaseAIProvider

settings = get_settings()


class ClaudeProvider(BaseAIProvider):
    """Provider for Anthropic Claude models (Opus, Sonnet, Haiku)."""

    def __init__(self):
        self.client = AsyncAnthropic(api_key=settings.ANTHROPIC_API_KEY)
        self.supported_models = [
            "claude-3-opus-20240229",
            "claude-3-sonnet-20240229",
            "claude-3-haiku-20240307",
        ]

    async def chat(
        self,
        messages: list[dict],
        model: str = "claude-3-sonnet-20240229",
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> str:
        response = await self.client.messages.create(
            model=model,
            messages=messages,
            max_tokens=max_tokens or 4096,
            temperature=temperature,
        )
        return response.content[0].text if response.content else ""

    async def chat_stream(
        self,
        messages: list[dict],
        model: str = "claude-3-sonnet-20240229",
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> AsyncGenerator[str, None]:
        async with self.client.messages.stream(
            model=model,
            messages=messages,
            max_tokens=max_tokens or 4096,
            temperature=temperature,
        ) as stream:
            async for text in stream.text_stream:
                yield text

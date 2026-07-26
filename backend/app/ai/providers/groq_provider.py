"""Groq provider — ultra-low latency inference."""

from typing import AsyncGenerator
from groq import AsyncGroq
from app.config import get_settings
from app.ai.providers.base import BaseAIProvider

settings = get_settings()


class GroqProvider(BaseAIProvider):
    """Provider for Groq's ultra-fast inference API."""

    def __init__(self):
        self.client = AsyncGroq(api_key=settings.GROQ_API_KEY)
        self.supported_models = [
            "llama3-70b-8192",
            "llama3-8b-8192",
            "mixtral-8x7b-32768",
            "gemma2-9b-it",
        ]

    async def chat(
        self,
        messages: list[dict],
        model: str = "llama3-70b-8192",
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> str:
        response = await self.client.chat.completions.create(
            model=model,
            messages=messages,
            temperature=temperature,
            max_tokens=max_tokens or 4096,
        )
        return response.choices[0].message.content or ""

    async def chat_stream(
        self,
        messages: list[dict],
        model: str = "llama3-70b-8192",
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> AsyncGenerator[str, None]:
        stream = await self.client.chat.completions.create(
            model=model,
            messages=messages,
            temperature=temperature,
            max_tokens=max_tokens or 4096,
            stream=True,
        )
        async for chunk in stream:
            if chunk.choices[0].delta.content:
                yield chunk.choices[0].delta.content

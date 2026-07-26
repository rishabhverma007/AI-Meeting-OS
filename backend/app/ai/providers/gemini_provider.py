"""Google Gemini provider implementation."""

from typing import AsyncGenerator
import google.generativeai as genai
from app.config import get_settings
from app.ai.providers.base import BaseAIProvider

settings = get_settings()


class GeminiProvider(BaseAIProvider):
    """Provider for Google Gemini models (Pro, Ultra)."""

    def __init__(self):
        genai.configure(api_key=settings.GEMINI_API_KEY)
        self.supported_models = ["gemini-1.5-pro", "gemini-1.5-flash", "gemini-pro"]

    async def chat(
        self,
        messages: list[dict],
        model: str = "gemini-1.5-pro",
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> str:
        model_instance = genai.GenerativeModel(model)
        # Convert OpenAI-style messages to Gemini format
        prompt = self._convert_messages(messages)
        response = await model_instance.generate_content_async(
            prompt,
            generation_config=genai.types.GenerationConfig(
                temperature=temperature,
                max_output_tokens=max_tokens or 4096,
            ),
        )
        return response.text or ""

    async def chat_stream(
        self,
        messages: list[dict],
        model: str = "gemini-1.5-pro",
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> AsyncGenerator[str, None]:
        model_instance = genai.GenerativeModel(model)
        prompt = self._convert_messages(messages)
        response = await model_instance.generate_content_async(
            prompt,
            generation_config=genai.types.GenerationConfig(
                temperature=temperature,
                max_output_tokens=max_tokens or 4096,
            ),
            stream=True,
        )
        async for chunk in response:
            if chunk.text:
                yield chunk.text

    def _convert_messages(self, messages: list[dict]) -> str:
        """Convert OpenAI-style messages to a single prompt string."""
        parts = []
        for msg in messages:
            role = msg.get("role", "user")
            content = msg.get("content", "")
            if role == "system":
                parts.append(f"System: {content}")
            elif role == "user":
                parts.append(f"User: {content}")
            elif role == "assistant":
                parts.append(f"Assistant: {content}")
        return "\n\n".join(parts)

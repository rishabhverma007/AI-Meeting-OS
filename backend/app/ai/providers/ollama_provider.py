"""Ollama provider — local LLM inference."""

from typing import AsyncGenerator
import httpx
from app.config import get_settings
from app.ai.providers.base import BaseAIProvider

settings = get_settings()


class OllamaProvider(BaseAIProvider):
    """Provider for locally-hosted Ollama models."""

    def __init__(self):
        self.base_url = settings.OLLAMA_HOST
        self.client = httpx.AsyncClient(timeout=60.0)
        self.supported_models = ["llama3", "llama3:70b", "mistral", "codellama", "mixtral"]

    async def chat(
        self,
        messages: list[dict],
        model: str = "llama3",
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> str:
        response = await self.client.post(
            f"{self.base_url}/api/chat",
            json={
                "model": model,
                "messages": messages,
                "options": {
                    "temperature": temperature,
                    "num_predict": max_tokens or 4096,
                },
                "stream": False,
            },
        )
        response.raise_for_status()
        data = response.json()
        return data.get("message", {}).get("content", "")

    async def chat_stream(
        self,
        messages: list[dict],
        model: str = "llama3",
        temperature: float = 0.7,
        max_tokens: int | None = None,
    ) -> AsyncGenerator[str, None]:
        async with self.client.stream(
            "POST",
            f"{self.base_url}/api/chat",
            json={
                "model": model,
                "messages": messages,
                "options": {
                    "temperature": temperature,
                    "num_predict": max_tokens or 4096,
                },
                "stream": True,
            },
        ) as response:
            async for line in response.aiter_lines():
                if line:
                    import json
                    try:
                        data = json.loads(line)
                        content = data.get("message", {}).get("content", "")
                        if content:
                            yield content
                    except json.JSONDecodeError:
                        continue

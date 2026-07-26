"""
AI Router — Intelligently routes requests to the optimal LLM provider.

Task-to-model mapping:
- Transcription: Whisper (local)
- Summarization: Claude 3.5 Sonnet
- Real-time chat: GPT-4o or Groq (low latency)
- Code generation: Claude 3.5 Sonnet or GPT-4o
- Research: Gemini 1.5 Pro (long context)
- Simple tasks: Groq Llama3 (fast/cheap)
- Local: Ollama (offline)
"""

from enum import Enum
from typing import AsyncGenerator, Optional
from dataclasses import dataclass
from loguru import logger

from app.config import get_settings
from app.ai.providers.openai_provider import OpenAIProvider
from app.ai.providers.claude_provider import ClaudeProvider
from app.ai.providers.gemini_provider import GeminiProvider
from app.ai.providers.groq_provider import GroqProvider
from app.ai.providers.ollama_provider import OllamaProvider

settings = get_settings()


class TaskType(str, Enum):
    CHAT = "chat"
    SUMMARIZATION = "summarization"
    CODE_GENERATION = "code_generation"
    ANALYSIS = "analysis"
    EXTRACTION = "extraction"
    RESEARCH = "research"
    TRANSCRIPTION = "transcription"
    EMBEDDING = "embedding"
    SIMPLE = "simple"
    CREATIVE = "creative"


@dataclass
class ModelRoute:
    provider: str
    model: str
    reason: str
    supports_streaming: bool = True
    max_tokens: int = 4096
    temperature: float = 0.7


class AIRouter:
    """Routes AI tasks to the optimal provider based on capabilities and availability."""

    def __init__(self):
        self.providers: dict[str, object] = {}
        self._init_providers()

    def _init_providers(self):
        """Initialize available AI providers."""
        if settings.OPENAI_API_KEY:
            self.providers["openai"] = OpenAIProvider()
            logger.info("OpenAI provider initialized")
        if settings.ANTHROPIC_API_KEY:
            self.providers["claude"] = ClaudeProvider()
            logger.info("Anthropic Claude provider initialized")
        if settings.GEMINI_API_KEY:
            self.providers["gemini"] = GeminiProvider()
            logger.info("Google Gemini provider initialized")
        if settings.GROQ_API_KEY:
            self.providers["groq"] = GroqProvider()
            logger.info("Groq provider initialized")
        if settings.ENABLE_LOCAL_LLM:
            self.providers["ollama"] = OllamaProvider()
            logger.info("Ollama local provider initialized")

    def get_route(self, task: TaskType, preferences: Optional[dict] = None) -> ModelRoute:
        """Determine the best model route for a given task."""
        preferred_provider = preferences.get("provider") if preferences else None
        preferred_model = preferences.get("model") if preferences else None

        # User preference override
        if preferred_provider and preferred_provider in self.providers:
            return ModelRoute(
                provider=preferred_provider,
                model=preferred_model or self._get_default_model(preferred_provider),
                reason="User preference",
            )

        # Smart routing based on task
        routes = {
            TaskType.CHAT: [
                ("groq", "llama3-70b-8192", "Lowest latency for real-time chat"),
                ("openai", "gpt-4o", "Excellent general chat"),
                ("claude", "claude-3-sonnet-20240229", "Thoughtful responses"),
            ],
            TaskType.SUMMARIZATION: [
                ("claude", "claude-3-opus-20240229", "Best at summarization"),
                ("openai", "gpt-4o", "Strong summarization"),
                ("gemini", "gemini-1.5-pro", "Long context understanding"),
            ],
            TaskType.CODE_GENERATION: [
                ("claude", "claude-3-sonnet-20240229", "Superior code generation"),
                ("openai", "gpt-4o", "Excellent code generation"),
                ("groq", "mixtral-8x7b-32768", "Fast code generation"),
            ],
            TaskType.ANALYSIS: [
                ("openai", "gpt-4o", "Strong analytical reasoning"),
                ("claude", "claude-3-sonnet-20240229", "Nuanced analysis"),
            ],
            TaskType.RESEARCH: [
                ("gemini", "gemini-1.5-pro", "Longest context window"),
                ("claude", "claude-3-opus-20240229", "Deep research"),
            ],
            TaskType.SIMPLE: [
                ("groq", "llama3-8b-8192", "Fast and cheap"),
                ("ollama", "llama3", "Local, no API cost"),
            ],
            TaskType.CREATIVE: [
                ("claude", "claude-3-sonnet-20240229", "Creative writing"),
                ("openai", "gpt-4o", "Creative tasks"),
            ],
        }

        for provider_name, model, reason in routes.get(task, routes[TaskType.CHAT]):
            if provider_name in self.providers or provider_name == "ollama":
                return ModelRoute(
                    provider=provider_name,
                    model=model,
                    reason=reason,
                )

        # Fallback
        for provider_name in self.providers:
            return ModelRoute(
                provider=provider_name,
                model=self._get_default_model(provider_name),
                reason="Fallback — no preferred provider available",
            )

        raise RuntimeError("No AI providers configured. Please add at least one API key.")

    def _get_default_model(self, provider: str) -> str:
        defaults = {
            "openai": "gpt-4o",
            "claude": "claude-3-sonnet-20240229",
            "gemini": "gemini-1.5-pro",
            "groq": "llama3-70b-8192",
            "ollama": settings.OLLAMA_DEFAULT_MODEL,
        }
        return defaults.get(provider, "gpt-4o")

    async def chat(
        self,
        messages: list[dict],
        task: TaskType = TaskType.CHAT,
        stream: bool = False,
        preferences: Optional[dict] = None,
    ) -> AsyncGenerator[str, None] | str:
        """Send a chat completion request to the optimal provider."""
        route = self.get_route(task, preferences)
        provider = self.providers.get(route.provider)

        if not provider:
            raise ValueError(f"Provider {route.provider} not initialized")

        logger.info(f"Routing {task.value} → {route.provider}/{route.model} ({route.reason})")

        if stream:
            return provider.chat_stream(messages, model=route.model, temperature=route.temperature)
        else:
            return await provider.chat(messages, model=route.model, temperature=route.temperature)


# Global router instance
ai_router = AIRouter()

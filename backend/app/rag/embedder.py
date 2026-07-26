"""Text embedding service."""

from typing import List, Optional
import numpy as np
from loguru import logger
from app.config import get_settings

settings = get_settings()


class Embedder:
    """Generate embeddings for text chunks using the configured provider."""

    def __init__(self):
        self._model = None
        self._client = None
        self._initialized = False
        self.dimension = 1536  # OpenAI default

    async def initialize(self):
        """Initialize the embedding model."""
        if self._initialized:
            return

        if settings.OPENAI_API_KEY:
            from openai import AsyncOpenAI
            self._client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
            self.dimension = 1536
            logger.info("Using OpenAI embeddings")
        else:
            try:
                from sentence_transformers import SentenceTransformer
                self._model = SentenceTransformer("all-MiniLM-L6-v2")
                self.dimension = 384
                logger.info("Using sentence-transformers for local embeddings")
            except Exception as e:
                logger.warning(f"Failed to load sentence-transformers: {e}")
                raise

        self._initialized = True

    async def embed(self, text: str) -> List[float]:
        """Generate embedding for a single text string."""
        await self.initialize()

        if self._client:
            response = await self._client.embeddings.create(
                model="text-embedding-3-small",
                input=text,
            )
            return response.data[0].embedding
        else:
            embedding = self._model.encode(text, normalize_embeddings=True)
            return embedding.tolist()

    async def embed_batch(self, texts: List[str]) -> List[List[float]]:
        """Generate embeddings for multiple texts."""
        await self.initialize()

        if self._client:
            response = await self._client.embeddings.create(
                model="text-embedding-3-small",
                input=texts,
            )
            return [data.embedding for data in response.data]
        else:
            embeddings = self._model.encode(texts, normalize_embeddings=True)
            return embeddings.tolist()

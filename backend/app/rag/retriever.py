"""Qdrant-based vector retrieval for RAG."""

from typing import List, Optional
from dataclasses import dataclass, field
from loguru import logger
from qdrant_client import QdrantClient
from qdrant_client.http import models as qdrant_models
from qdrant_client.http.exceptions import UnexpectedResponse

from app.config import get_settings
from app.rag.embedder import Embedder
from app.rag.chunker import TextChunker, Chunk

settings = get_settings()


@dataclass
class RetrievedDocument:
    """A document retrieved from the vector store."""
    chunk_id: str
    document_id: str
    content: str
    score: float
    metadata: dict = field(default_factory=dict)
    document_name: str = ""


class QdrantRetriever:
    """Vector search retrieval using Qdrant."""

    def __init__(self):
        self.client = QdrantClient(
            host=settings.QDRANT_HOST,
            port=settings.QDRANT_PORT,
            prefer_grpc=True,
        )
        self.embedder = Embedder()
        self.chunker = TextChunker()
        self.collection_name = settings.QDRANT_COLLECTION

    async def ensure_collection(self):
        """Create the collection if it doesn't exist."""
        try:
            self.client.get_collection(self.collection_name)
        except (UnexpectedResponse, ValueError):
            logger.info(f"Creating collection: {self.collection_name}")
            await self.embedder.initialize()
            self.client.create_collection(
                collection_name=self.collection_name,
                vectors_config=qdrant_models.VectorParams(
                    size=self.embedder.dimension,
                    distance=qdrant_models.Distance.COSINE,
                ),
            )

    async def index_document(
        self,
        document_id: str,
        text: str,
        metadata: Optional[dict] = None,
    ) -> int:
        """Chunk, embed, and store a document in Qdrant."""
        await self.ensure_collection()
        chunks = self.chunker.chunk_document(text)

        embeddings = await self.embedder.embed_batch([c.text for c in chunks])

        points = []
        for i, (chunk, embedding) in enumerate(zip(chunks, embeddings)):
            point_id = f"{document_id}_{i}"
            points.append(qdrant_models.PointStruct(
                id=point_id,
                vector=embedding,
                payload={
                    "document_id": document_id,
                    "chunk_index": i,
                    "content": chunk.text,
                    "token_count": chunk.token_count,
                    "metadata": metadata or {},
                },
            ))

        self.client.upsert(
            collection_name=self.collection_name,
            points=points,
        )

        logger.info(f"Indexed {len(chunks)} chunks for document {document_id}")
        return len(chunks)

    async def search(
        self,
        query: str,
        limit: int = 5,
        score_threshold: float = 0.5,
        filter_document_id: Optional[str] = None,
    ) -> List[RetrievedDocument]:
        """Search for relevant document chunks."""
        await self.ensure_collection()
        query_vector = await self.embedder.embed(query)

        query_filter = None
        if filter_document_id:
            query_filter = qdrant_models.Filter(
                must=[
                    qdrant_models.FieldCondition(
                        key="document_id",
                        match=qdrant_models.MatchValue(value=filter_document_id),
                    )
                ]
            )

        search_result = self.client.search(
            collection_name=self.collection_name,
            query_vector=query_vector,
            limit=limit,
            query_filter=query_filter,
            score_threshold=score_threshold,
        )

        results = []
        for point in search_result:
            results.append(RetrievedDocument(
                chunk_id=point.id,
                document_id=point.payload.get("document_id", ""),
                content=point.payload.get("content", ""),
                score=point.score,
                metadata=point.payload.get("metadata", {}),
                document_name=point.payload.get("metadata", {}).get("name", ""),
            ))

        return results

    async def delete_document(self, document_id: str):
        """Delete all chunks for a document."""
        self.client.delete(
            collection_name=self.collection_name,
            points_selector=qdrant_models.FilterSelector(
                filter=qdrant_models.Filter(
                    must=[
                        qdrant_models.FieldCondition(
                            key="document_id",
                            match=qdrant_models.MatchValue(value=document_id),
                        )
                    ]
                )
            ),
        )
        logger.info(f"Deleted document {document_id} from vector store")


retriever = QdrantRetriever()

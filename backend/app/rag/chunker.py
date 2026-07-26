"""Document chunking with multiple strategies."""

from typing import List, Optional
from dataclasses import dataclass
import tiktoken
from loguru import logger


@dataclass
class Chunk:
    """A single document chunk."""
    text: str
    index: int
    token_count: int
    metadata: dict


class TextChunker:
    """Intelligent document chunker with multiple strategies."""

    def __init__(self, chunk_size: int = 512, chunk_overlap: int = 64):
        self.chunk_size = chunk_size
        self.chunk_overlap = chunk_overlap
        self.encoding = tiktoken.get_encoding("cl100k_base")

    def chunk_recursive(self, text: str, separators: Optional[List[str]] = None) -> List[Chunk]:
        """Recursive text splitting with natural boundaries."""
        if separators is None:
            separators = ["\n\n", "\n", ". ", " ", ""]

        chunks = []
        self._recursive_split(text, separators, 0, chunks)
        return chunks

    def _recursive_split(self, text: str, separators: List[str], depth: int, chunks: List[Chunk]):
        """Recursively split text using separators."""
        if not text.strip():
            return

        tokens = len(self.encoding.encode(text))
        if tokens <= self.chunk_size:
            chunks.append(Chunk(
                text=text.strip(),
                index=len(chunks),
                token_count=tokens,
                metadata={"strategy": "recursive", "depth": depth},
            ))
            return

        separator = separators[min(depth, len(separators) - 1)]

        if separator == "":
            # Character-level split
            for i in range(0, len(text), self.chunk_size):
                chunk_text = text[i:i + self.chunk_size]
                if chunk_text.strip():
                    chunks.append(Chunk(
                        text=chunk_text.strip(),
                        index=len(chunks),
                        token_count=len(self.encoding.encode(chunk_text)),
                        metadata={"strategy": "character", "position": i},
                    ))
            return

        parts = text.split(separator)
        current = []
        current_tokens = 0

        for part in parts:
            part_tokens = len(self.encoding.encode(part + separator))
            if current_tokens + part_tokens > self.chunk_size and current:
                chunk_text = separator.join(current)
                chunks.append(Chunk(
                    text=chunk_text.strip(),
                    index=len(chunks),
                    token_count=current_tokens,
                    metadata={"strategy": "recursive", "separator": separator, "depth": depth},
                ))
                # Keep overlap
                overlap_tokens = 0
                overlap_parts = []
                for p in reversed(current):
                    p_tokens = len(self.encoding.encode(p + separator))
                    if overlap_tokens + p_tokens > self.chunk_overlap:
                        break
                    overlap_tokens += p_tokens
                    overlap_parts.insert(0, p)
                current = overlap_parts.copy()
                current_tokens = overlap_tokens

            current.append(part)
            current_tokens += part_tokens

        if current:
            chunk_text = separator.join(current)
            chunks.append(Chunk(
                text=chunk_text.strip(),
                index=len(chunks),
                token_count=current_tokens,
                metadata={"strategy": "recursive", "separator": separator, "depth": depth},
            ))

    def chunk_semantic(self, text: str) -> List[Chunk]:
        """Semantic chunking based on topic changes."""
        # Simple semantic chunking by paragraphs
        paragraphs = text.split("\n\n")
        chunks = []
        current = []
        current_tokens = 0

        for para in paragraphs:
            para_tokens = len(self.encoding.encode(para))
            if current_tokens + para_tokens > self.chunk_size and current:
                chunk_text = "\n\n".join(current)
                chunks.append(Chunk(
                    text=chunk_text.strip(),
                    index=len(chunks),
                    token_count=current_tokens,
                    metadata={"strategy": "semantic"},
                ))
                current = []
                current_tokens = 0
            current.append(para)
            current_tokens += para_tokens

        if current:
            chunk_text = "\n\n".join(current)
            chunks.append(Chunk(
                text=chunk_text.strip(),
                index=len(chunks),
                token_count=current_tokens,
                metadata={"strategy": "semantic"},
            ))

        return chunks

    def chunk_document(self, text: str, strategy: str = "recursive") -> List[Chunk]:
        """Chunk a document using the specified strategy."""
        logger.debug(f"Chunking document ({len(text)} chars) with {strategy} strategy")

        if strategy == "recursive":
            return self.chunk_recursive(text)
        elif strategy == "semantic":
            return self.chunk_semantic(text)
        else:
            logger.warning(f"Unknown chunking strategy: {strategy}, using recursive")
            return self.chunk_recursive(text)

"""Document management and RAG API routes."""

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, Query
from pydantic import BaseModel
from typing import Optional, List
from app.auth.middleware import get_current_user

router = APIRouter()


class SearchRequest(BaseModel):
    query: str
    limit: int = 5
    document_id: Optional[str] = None


DOCUMENTS_DB = {}


@router.get("/")
async def list_documents(
    limit: int = Query(20, le=100),
    offset: int = Query(0, ge=0),
    user: dict = Depends(get_current_user),
):
    """List all uploaded documents."""
    docs = list(DOCUMENTS_DB.values())
    docs.sort(key=lambda d: d.get("created_at", ""), reverse=True)
    return {
        "documents": docs[offset:offset + limit],
        "total": len(docs),
    }


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...),
    user: dict = Depends(get_current_user),
):
    """Upload a document for indexing."""
    import uuid
    doc_id = str(uuid.uuid4())
    content = await file.read()

    doc = {
        "id": doc_id,
        "name": file.filename,
        "size_bytes": len(content),
        "type": file.filename.split(".")[-1] if "." in file.filename else "unknown",
        "status": "uploaded",
        "chunk_count": 0,
        "created_at": "2024-01-01T00:00:00Z",
    }
    DOCUMENTS_DB[doc_id] = doc
    return doc


@router.post("/search")
async def search_documents(
    request: SearchRequest,
    user: dict = Depends(get_current_user),
):
    """Search documents using RAG."""
    # In production, uses Qdrant
    return {
        "results": [],
        "query": request.query,
    }


@router.delete("/{document_id}")
async def delete_document(
    document_id: str,
    user: dict = Depends(get_current_user),
):
    """Delete a document."""
    if document_id not in DOCUMENTS_DB:
        raise HTTPException(status_code=404, detail="Document not found")
    del DOCUMENTS_DB[document_id]
    return {"message": "Document deleted"}

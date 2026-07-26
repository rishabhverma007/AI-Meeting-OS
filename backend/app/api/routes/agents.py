"""Agent management and execution API routes."""

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional
from app.auth.middleware import get_current_user
from app.agents.meeting_agent import MeetingAgent
from app.agents.research_agent import ResearchAgent
from app.agents.document_agent import DocumentAgent
from app.agents.coding_agent import CodingAgent
from app.agents.email_agent import EmailAgent
from app.agents.presentation_agent import PresentationAgent
from app.agents.summary_agent import SummaryAgent
from app.agents.task_agent import TaskAgent
from app.agents.calendar_agent import CalendarAgent
from app.agents.base import AgentContext

router = APIRouter()

# Agent registry
AGENTS = {
    "meeting": MeetingAgent(),
    "research": ResearchAgent(),
    "document": DocumentAgent(),
    "coding": CodingAgent(),
    "email": EmailAgent(),
    "presentation": PresentationAgent(),
    "summary": SummaryAgent(),
    "task": TaskAgent(),
    "calendar": CalendarAgent(),
}

AGENT_METADATA = {
    "meeting": {"name": "Meeting Assistant", "description": "Live meeting assistance and context understanding", "icon": "Video"},
    "research": {"name": "Research Agent", "description": "Web research and deep dives", "icon": "Search"},
    "document": {"name": "Document Agent", "description": "Document analysis and Q&A", "icon": "FileText"},
    "coding": {"name": "Coding Agent", "description": "Code generation and review", "icon": "Code"},
    "email": {"name": "Email Agent", "description": "Email composition and management", "icon": "Mail"},
    "presentation": {"name": "Presentation Agent", "description": "Slide deck generation", "icon": "Presentation"},
    "summary": {"name": "Summary Agent", "description": "Meeting summarization", "icon": "FileText"},
    "task": {"name": "Task Agent", "description": "Action item extraction", "icon": "CheckSquare"},
    "calendar": {"name": "Calendar Agent", "description": "Calendar management", "icon": "Calendar"},
}


class AgentChatRequest(BaseModel):
    agent_type: str
    message: str
    session_id: Optional[str] = None
    meeting_id: Optional[str] = None
    stream: bool = False


@router.get("/")
async def list_agents(user: dict = Depends(get_current_user)):
    """List all available agents with their metadata."""
    return {
        "agents": [
            {"type": k, **v, "status": "idle", "is_active": True}
            for k, v in AGENT_METADATA.items()
        ]
    }


@router.get("/{agent_type}")
async def get_agent(
    agent_type: str,
    user: dict = Depends(get_current_user),
):
    """Get details about a specific agent."""
    if agent_type not in AGENTS:
        raise HTTPException(status_code=404, detail=f"Agent '{agent_type}' not found")
    return {"type": agent_type, **AGENT_METADATA[agent_type], "status": "idle"}


@router.post("/chat")
async def chat_with_agent(
    request: AgentChatRequest,
    user: dict = Depends(get_current_user),
):
    """Chat with a specific agent."""
    agent = AGENTS.get(request.agent_type)
    if not agent:
        raise HTTPException(status_code=404, detail=f"Agent '{request.agent_type}' not found")

    context = AgentContext(
        user_id=user.get("user_id", ""),
        session_id=request.session_id or "",
        meeting_id=request.meeting_id,
    )

    result = await agent.execute(request.message, context)
    return {"response": result, "agent_type": request.agent_type}


@router.post("/{agent_type}/plan")
async def plan_with_agent(
    agent_type: str,
    task: str,
    user: dict = Depends(get_current_user),
):
    """Ask an agent to create a plan for a task."""
    agent = AGENTS.get(agent_type)
    if not agent:
        raise HTTPException(status_code=404, detail=f"Agent '{agent_type}' not found")

    plan = await agent.plan(task)
    return {"plan": plan, "agent_type": agent_type}

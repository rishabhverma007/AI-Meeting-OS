"""WebSocket handler for real-time communication.

Handles:
- Live transcription streaming
- Real-time agent responses
- Meeting state updates
- Audio streaming
"""

import json
import asyncio
from typing import Any
from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from loguru import logger

websocket_router = APIRouter()


class ConnectionManager:
    """Manages WebSocket connections for real-time communication."""

    def __init__(self):
        self.active_connections: dict[str, list[WebSocket]] = {}
        self.meeting_connections: dict[str, list[WebSocket]] = {}

    async def connect(self, websocket: WebSocket, client_id: str):
        await websocket.accept()
        if client_id not in self.active_connections:
            self.active_connections[client_id] = []
        self.active_connections[client_id].append(websocket)
        logger.info(f"WebSocket connected: {client_id}")

    def disconnect(self, websocket: WebSocket, client_id: str):
        if client_id in self.active_connections:
            self.active_connections[client_id].remove(websocket)
            if not self.active_connections[client_id]:
                del self.active_connections[client_id]

        # Remove from meeting connections
        for meeting_id in list(self.meeting_connections.keys()):
            if websocket in self.meeting_connections[meeting_id]:
                self.meeting_connections[meeting_id].remove(websocket)
                if not self.meeting_connections[meeting_id]:
                    del self.meeting_connections[meeting_id]

    async def send_personal(self, message: dict, client_id: str):
        """Send a message to a specific client."""
        if client_id in self.active_connections:
            for ws in self.active_connections[client_id]:
                try:
                    await ws.send_json(message)
                except Exception:
                    pass

    async def broadcast_to_meeting(self, meeting_id: str, message: dict):
        """Broadcast a message to all participants in a meeting."""
        if meeting_id in self.meeting_connections:
            for ws in self.meeting_connections[meeting_id]:
                try:
                    await ws.send_json(message)
                except Exception:
                    pass

    async def broadcast(self, message: dict):
        """Broadcast to all connected clients."""
        for client_id in list(self.active_connections.keys()):
            await self.send_personal(message, client_id)


manager = ConnectionManager()


@websocket_router.websocket("/transcribe")
async def transcription_websocket(websocket: WebSocket):
    """WebSocket endpoint for live transcription."""
    await manager.connect(websocket, "transcribe-client")
    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)

            if message.get("type") == "audio_chunk":
                # Process audio chunk through Whisper
                # In production: send to speech pipeline
                await manager.send_personal({
                    "type": "transcription",
                    "text": "Processing audio...",
                    "speaker": "unknown",
                    "timestamp": 0.0,
                    "is_final": False,
                }, "transcribe-client")

            elif message.get("type") == "start_meeting":
                meeting_id = message.get("meeting_id")
                if meeting_id:
                    if meeting_id not in manager.meeting_connections:
                        manager.meeting_connections[meeting_id] = []
                    manager.meeting_connections[meeting_id].append(websocket)

    except WebSocketDisconnect:
        manager.disconnect(websocket, "transcribe-client")


@websocket_router.websocket("/agent")
async def agent_websocket(websocket: WebSocket):
    """WebSocket endpoint for streaming agent responses."""
    await manager.connect(websocket, "agent-client")
    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)

            agent_type = message.get("agent_type", "meeting")
            user_message = message.get("message", "")

            # Simulate streaming response
            await manager.send_personal({
                "type": "agent_start",
                "agent_type": agent_type,
            }, "agent-client")

            # Stream response tokens
            response_text = f"Hello! I'm the {agent_type} agent. How can I help you?"
            words = response_text.split()
            for i, word in enumerate(words):
                await manager.send_personal({
                    "type": "agent_token",
                    "agent_type": agent_type,
                    "token": word + (" " if i < len(words) - 1 else ""),
                    "index": i,
                }, "agent-client")
                await asyncio.sleep(0.03)

            await manager.send_personal({
                "type": "agent_complete",
                "agent_type": agent_type,
            }, "agent-client")

    except WebSocketDisconnect:
        manager.disconnect(websocket, "agent-client")


@websocket_router.websocket("/meeting/{meeting_id}")
async def meeting_websocket(websocket: WebSocket, meeting_id: str):
    """WebSocket endpoint for real-time meeting updates."""
    await manager.connect(websocket, f"meeting-{meeting_id}")

    if meeting_id not in manager.meeting_connections:
        manager.meeting_connections[meeting_id] = []
    manager.meeting_connections[meeting_id].append(websocket)

    try:
        while True:
            data = await websocket.receive_text()
            message = json.loads(data)

            # Broadcast to all meeting participants
            await manager.broadcast_to_meeting(meeting_id, {
                "type": "meeting_update",
                "meeting_id": meeting_id,
                **message,
            })

    except WebSocketDisconnect:
        manager.disconnect(websocket, f"meeting-{meeting_id}")

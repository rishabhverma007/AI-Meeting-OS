/** Core type definitions for MeetingMind AI. */

// Meeting types
export interface Meeting {
  id: string;
  title: string;
  description?: string;
  status: "scheduled" | "active" | "paused" | "completed" | "cancelled";
  platform?: string;
  platform_url?: string;
  scheduled_at?: string;
  started_at?: string;
  ended_at?: string;
  duration_seconds?: number;
  participants: Participant[];
  tags: string[];
  is_favorite: boolean;
  transcription_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface Participant {
  id: string;
  name: string;
  email?: string;
  avatar_url?: string;
  role?: string;
}

export interface Transcript {
  id: string;
  meeting_id: string;
  speaker_name: string;
  speaker_id: string;
  text: string;
  language: string;
  timestamp_seconds: number;
  confidence: number;
  is_final: boolean;
  created_at: string;
}

export interface MeetingSummary {
  id: string;
  meeting_id: string;
  executive_summary: string;
  key_points: string[];
  decisions: string[];
  risks: string[];
  open_questions: string[];
  next_steps: string[];
  action_items: ActionItem[];
  sentiment: string;
  tags: string[];
  created_at: string;
}

export interface ActionItem {
  id: string;
  meeting_id: string;
  text: string;
  assignee?: string;
  priority: "low" | "medium" | "high" | "critical";
  status: "pending" | "in_progress" | "completed" | "cancelled";
  due_date?: string;
  completed_at?: string;
  created_at: string;
}

export interface Decision {
  id: string;
  meeting_id: string;
  text: string;
  made_by: string;
  is_consensus: boolean;
  created_at: string;
}

// Agent types
export type AgentType =
  | "meeting"
  | "research"
  | "document"
  | "coding"
  | "email"
  | "presentation"
  | "summary"
  | "task"
  | "calendar";

export interface Agent {
  type: AgentType;
  name: string;
  description: string;
  icon: string;
  status: "idle" | "processing" | "waiting" | "error" | "disabled";
  is_active: boolean;
}

export interface AgentMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  agent_type?: AgentType;
}

// Document types
export type DocumentType = "pdf" | "docx" | "pptx" | "txt" | "markdown" | "csv" | "image" | "url" | "code" | "other";

export interface KnowledgeDocument {
  id: string;
  name: string;
  type: DocumentType;
  status: "uploading" | "processing" | "ready" | "error";
  size_bytes: number;
  chunk_count: number;
  tags: string[];
  created_at: string;
}

// Analytics types
export interface AnalyticsOverview {
  total_meetings: number;
  total_duration_minutes: number;
  total_action_items: number;
  completed_action_items: number;
  weekly_trend: { date: string; meetings: number; duration: number }[];
  topics: { topic: string; count: number }[];
  sentiment_trend: number;
  productivity_score: number;
}

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  role: "admin" | "user" | "viewer";
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: "light" | "dark" | "system";
  language: string;
  notifications: boolean;
  privacy_mode: boolean;
  llm_provider?: string;
  llm_model?: string;
}

// Navigation
export interface NavItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
  active?: boolean;
}

// WebSocket message types
export type WSMessageType =
  | "transcription"
  | "transcript_segment"
  | "agent_start"
  | "agent_token"
  | "agent_complete"
  | "agent_error"
  | "meeting_update"
  | "meeting_state";

export interface WSMessage {
  type: WSMessageType;
  [key: string]: unknown;
}

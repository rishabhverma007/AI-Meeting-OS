/** API client for communicating with the MeetingMind backend. */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

interface FetchOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

class ApiClient {
  private token: string | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("meetingmind_token");
    }
  }

  setToken(token: string | null) {
    this.token = token;
    if (typeof window !== "undefined") {
      if (token) localStorage.setItem("meetingmind_token", token);
      else localStorage.removeItem("meetingmind_token");
    }
  }

  getToken(): string | null {
    return this.token;
  }

  private async request<T>(endpoint: string, options: FetchOptions = {}): Promise<T> {
    const { params, ...fetchOptions } = options;

    let url = `${API_BASE}${endpoint}`;
    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.append(key, String(value));
      });
      const queryString = searchParams.toString();
      if (queryString) url += `?${queryString}`;
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }

    const response = await fetch(url, {
      ...fetchOptions,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "Unknown error" }));
      throw new Error(error.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth
  async login(email: string, password: string) {
    return this.request<{ access_token: string; user: Record<string, unknown> }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  }

  async register(email: string, name: string, password: string) {
    return this.request<{ access_token: string; user: Record<string, unknown> }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, name, password }),
    });
  }

  async getMe() {
    return this.request<Record<string, unknown>>("/auth/me");
  }

  // Meetings
  async getMeetings(params?: { status?: string; limit?: number; offset?: number }) {
    return this.request<{ meetings: Record<string, unknown>[]; total: number }>("/meetings/", { params });
  }

  async getMeeting(id: string) {
    return this.request<Record<string, unknown>>(`/meetings/${id}`);
  }

  async createMeeting(data: Record<string, unknown>) {
    return this.request<Record<string, unknown>>("/meetings/", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateMeeting(id: string, data: Record<string, unknown>) {
    return this.request<Record<string, unknown>>(`/meetings/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteMeeting(id: string) {
    return this.request<Record<string, unknown>>(`/meetings/${id}`, { method: "DELETE" });
  }

  async getMeetingTranscript(id: string) {
    return this.request<Record<string, unknown>>(`/meetings/${id}/transcript`);
  }

  async getMeetingSummary(id: string) {
    return this.request<Record<string, unknown>>(`/meetings/${id}/summary`);
  }

  // Agents
  async getAgents() {
    return this.request<{ agents: Record<string, unknown>[] }>("/agents/");
  }

  async chatWithAgent(agentType: string, message: string, sessionId?: string, meetingId?: string) {
    return this.request<{ response: string }>("/agents/chat", {
      method: "POST",
      body: JSON.stringify({ agent_type: agentType, message, session_id: sessionId, meeting_id: meetingId }),
    });
  }

  // Documents
  async getDocuments(params?: { limit?: number; offset?: number }) {
    return this.request<{ documents: Record<string, unknown>[]; total: number }>("/documents/", { params });
  }

  async searchDocuments(query: string, limit?: number) {
    return this.request<{ results: Record<string, unknown>[] }>("/documents/search", {
      method: "POST",
      body: JSON.stringify({ query, limit }),
    });
  }

  // Analytics
  async getAnalyticsOverview() {
    return this.request<Record<string, unknown>>("/analytics/overview");
  }

  async getWeeklyAnalytics(weeks?: number) {
    return this.request<Record<string, unknown>>("/analytics/weekly", { params: { weeks } });
  }

  // Health
  async healthCheck() {
    return this.request<{ status: string }>("/../health");
  }
}

export const api = new ApiClient();

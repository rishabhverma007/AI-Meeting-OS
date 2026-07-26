import { create } from "zustand";
import type { Agent, AgentMessage, AgentType } from "@/types";

interface AgentStore {
  agents: Agent[];
  activeAgent: AgentType | null;
  messages: Record<string, AgentMessage[]>;
  isStreaming: boolean;
  streamingContent: string;

  setAgents: (agents: Agent[]) => void;
  setActiveAgent: (type: AgentType | null) => void;
  addMessage: (agentType: string, message: AgentMessage) => void;
  setMessages: (agentType: string, messages: AgentMessage[]) => void;
  setIsStreaming: (streaming: boolean) => void;
  setStreamingContent: (content: string) => void;
  appendStreamingContent: (content: string) => void;
  clearMessages: (agentType: string) => void;
}

export const useAgentStore = create<AgentStore>((set) => ({
  agents: [],
  activeAgent: null,
  messages: {},
  isStreaming: false,
  streamingContent: "",

  setAgents: (agents) => set({ agents }),
  setActiveAgent: (type) => set({ activeAgent: type }),
  addMessage: (agentType, message) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [agentType]: [...(state.messages[agentType] || []), message],
      },
    })),
  setMessages: (agentType, messages) =>
    set((state) => ({
      messages: { ...state.messages, [agentType]: messages },
    })),
  setIsStreaming: (streaming) => set({ isStreaming: streaming }),
  setStreamingContent: (content) => set({ streamingContent: content }),
  appendStreamingContent: (content) =>
    set((state) => ({ streamingContent: state.streamingContent + content })),
  clearMessages: (agentType) =>
    set((state) => ({
      messages: { ...state.messages, [agentType]: [] },
    })),
}));

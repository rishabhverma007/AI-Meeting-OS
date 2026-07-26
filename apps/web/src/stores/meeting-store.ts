import { create } from "zustand";
import type { Meeting, Transcript, ActionItem } from "@/types";

interface MeetingStore {
  meetings: Meeting[];
  currentMeeting: Meeting | null;
  transcripts: Transcript[];
  actionItems: ActionItem[];
  isRecording: boolean;
  isLoading: boolean;

  setMeetings: (meetings: Meeting[]) => void;
  setCurrentMeeting: (meeting: Meeting | null) => void;
  addTranscript: (transcript: Transcript) => void;
  setTranscripts: (transcripts: Transcript[]) => void;
  setActionItems: (items: ActionItem[]) => void;
  setIsRecording: (recording: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  addMeeting: (meeting: Meeting) => void;
  updateMeeting: (id: string, updates: Partial<Meeting>) => void;
  removeMeeting: (id: string) => void;
}

export const useMeetingStore = create<MeetingStore>((set) => ({
  meetings: [],
  currentMeeting: null,
  transcripts: [],
  actionItems: [],
  isRecording: false,
  isLoading: false,

  setMeetings: (meetings) => set({ meetings }),
  setCurrentMeeting: (meeting) => set({ currentMeeting: meeting }),
  addTranscript: (transcript) =>
    set((state) => ({ transcripts: [...state.transcripts, transcript] })),
  setTranscripts: (transcripts) => set({ transcripts }),
  setActionItems: (items) => set({ actionItems: items }),
  setIsRecording: (recording) => set({ isRecording: recording }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  addMeeting: (meeting) =>
    set((state) => ({ meetings: [meeting, ...state.meetings] })),
  updateMeeting: (id, updates) =>
    set((state) => ({
      meetings: state.meetings.map((m) =>
        m.id === id ? { ...m, ...updates } : m
      ),
      currentMeeting:
        state.currentMeeting?.id === id
          ? { ...state.currentMeeting, ...updates }
          : state.currentMeeting,
    })),
  removeMeeting: (id) =>
    set((state) => ({
      meetings: state.meetings.filter((m) => m.id !== id),
      currentMeeting:
        state.currentMeeting?.id === id ? null : state.currentMeeting,
    })),
}));

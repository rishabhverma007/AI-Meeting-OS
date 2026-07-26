"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import {
  Bot,
  Send,
  Sparkles,
  Mic,
  Paperclip,
  StopCircle,
} from "lucide-react";

export default function AssistantPage() {
  const [message, setMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I'm MeetingMind AI. I can help you with meeting summaries, research, document analysis, and more. What would you like to do?" },
    { role: "user", content: "Can you summarize my last product review meeting?" },
    { role: "assistant", content: "I found your Q1 Product Roadmap Review from yesterday. Here's a quick summary:\n\n**Key Points:**\n• Discussed Q1 milestones and deliverables\n• Decided to prioritize the mobile app redesign\n• Identified 3 critical bugs that need immediate attention\n• Team agreed to extend the testing phase by 1 week\n\n**Action Items:**\n1. @Alice: Finalize design specs by Friday\n2. @Bob: Set up testing environment\n3. @Carol: Update project timeline\n\nWould you like me to generate a full meeting report or export this summary?" },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages((prev) => [...prev, { role: "user", content: message }]);
    setMessage("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">AI Assistant</h1>
          <p className="text-muted-foreground">Ask anything about your meetings and documents</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="primary">
            <Sparkles className="h-3 w-3 mr-1" />
            GPT-4o
          </Badge>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col glass-card overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={msg.role === "assistant" ? "shrink-0" : "shrink-0"}>
                {msg.role === "assistant" ? (
                  <div className="h-10 w-10 rounded-xl bg-gradient-premium flex items-center justify-center">
                    <Bot className="h-5 w-5 text-white" />
                  </div>
                ) : (
                  <Avatar name="You" />
                )}
              </div>
              <div
                className={`max-w-[70%] rounded-2xl px-5 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                    : "glass-card rounded-tl-sm"
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-accent text-muted-foreground">
              <Paperclip className="h-5 w-5" />
            </button>
            <div className="flex-1 relative">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask about meetings, documents, or anything..."
                className="w-full glass-input text-sm pr-10"
              />
              {message.trim() ? (
                <button
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-primary text-primary-foreground"
                >
                  <Send className="h-4 w-4" />
                </button>
              ) : null}
            </div>
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`p-2.5 rounded-xl transition-all ${
                isRecording
                  ? "bg-red-500/10 text-red-400 animate-pulse-soft"
                  : "hover:bg-accent text-muted-foreground"
              }`}
            >
              {isRecording ? <StopCircle className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            MeetingMind AI uses GPT-4o, Claude 3.5, and Gemini 1.5 — routed automatically based on your task.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

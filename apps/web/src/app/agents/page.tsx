"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, GlassCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Bot,
  Video,
  Search,
  FileText,
  Code,
  Mail,
  Presentation,
  FileOutput,
  CheckSquare,
  Calendar,
  MessageSquare,
  Play,
  Settings,
  Sparkles,
} from "lucide-react";

const agents = [
  { type: "meeting", name: "Meeting Assistant", description: "Live meeting assistance and context understanding", icon: Video, color: "bg-blue-500/10 text-blue-400", gradient: "from-blue-500 to-cyan-500" },
  { type: "research", name: "Research Agent", description: "Web research, deep dives, and competitive analysis", icon: Search, color: "bg-purple-500/10 text-purple-400", gradient: "from-purple-500 to-pink-500" },
  { type: "document", name: "Document Agent", description: "Document analysis, Q&A, and knowledge extraction", icon: FileText, color: "bg-emerald-500/10 text-emerald-400", gradient: "from-emerald-500 to-teal-500" },
  { type: "coding", name: "Coding Agent", description: "Code generation, review, debugging, and architecture", icon: Code, color: "bg-amber-500/10 text-amber-400", gradient: "from-amber-500 to-orange-500" },
  { type: "email", name: "Email Agent", description: "Email composition, summarization, and management", icon: Mail, color: "bg-rose-500/10 text-rose-400", gradient: "from-rose-500 to-red-500" },
  { type: "presentation", name: "Presentation Agent", description: "Slide deck generation and presentation design", icon: Presentation, color: "bg-violet-500/10 text-violet-400", gradient: "from-violet-500 to-purple-500" },
  { type: "summary", name: "Summary Agent", description: "Meeting summarization and comprehensive notes", icon: FileOutput, color: "bg-indigo-500/10 text-indigo-400", gradient: "from-indigo-500 to-blue-500" },
  { type: "task", name: "Task Agent", description: "Action item extraction, tracking, and management", icon: CheckSquare, color: "bg-emerald-500/10 text-emerald-400", gradient: "from-emerald-500 to-green-500" },
  { type: "calendar", name: "Calendar Agent", description: "Scheduling, calendar management, and reminders", icon: Calendar, color: "bg-cyan-500/10 text-cyan-400", gradient: "from-cyan-500 to-sky-500" },
];

export default function AgentsPage() {
  const [activeAgent, setActiveAgent] = useState<string | null>(null);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">AI Agents</h1>
        <p className="text-muted-foreground">Specialized AI agents for every task</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {agents.map((agent, i) => {
          const Icon = agent.icon;
          const isActive = activeAgent === agent.type;
          return (
            <motion.div
              key={agent.type}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card
                hover
                onClick={() => setActiveAgent(activeAgent === agent.type ? null : agent.type)}
              >
                <div className="flex items-start gap-4">
                  <div className={`h-12 w-12 rounded-xl ${agent.color} flex items-center justify-center`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{agent.name}</h3>
                      <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    </div>
                    <p className="text-sm text-muted-foreground">{agent.description}</p>
                  </div>
                </div>

                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="mt-4 pt-4 border-t border-border space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <Badge variant="primary" size="sm">GPT-4o</Badge>
                      <Badge variant="outline" size="sm">Tools: 4</Badge>
                      <Badge variant="outline" size="sm">Memory</Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="primary" leftIcon={<Play className="h-3.5 w-3.5" />}>
                        Chat
                      </Button>
                      <Button size="sm" variant="outline" leftIcon={<Settings className="h-3.5 w-3.5" />}>
                        Configure
                      </Button>
                    </div>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Info card */}
      <GlassCard className="p-6 mt-8">
        <div className="flex items-start gap-4">
          <Sparkles className="h-6 w-6 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold mb-2">Multi-Agent Workflows</h3>
            <p className="text-sm text-muted-foreground">
              Agents can work together in sequences. For example, the Meeting Agent can hand off to the Summary Agent 
              for note generation, which then triggers the Task Agent for action items and the Calendar Agent for scheduling follow-ups.
            </p>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

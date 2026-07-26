"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import {
  ArrowLeft,
  Clock,
  Users,
  FileText,
  CheckSquare,
  Download,
  Share2,
  MoreHorizontal,
  Mic,
  MessageSquare,
  Calendar,
} from "lucide-react";
import Link from "next/link";

const mockTranscript = [
  { speaker: "Alice Chen", text: "Let's start with the Q1 roadmap review. Sarah, can you walk us through the timeline?", time: "0:00" },
  { speaker: "Sarah Miller", text: "Sure. We're looking at a 12-week sprint cycle starting next month. The main deliverables are the mobile app redesign, API v2, and the admin dashboard.", time: "0:15" },
  { speaker: "Bob Zhang", text: "One concern - the mobile redesign timeline seems aggressive. We'll need at least 2 more weeks for the testing phase.", time: "1:30" },
  { speaker: "Alice Chen", text: "Good point. Let's push the launch date by one week and allocate more QA resources.", time: "2:45" },
  { speaker: "Sarah Miller", text: "Agreed. I'll update the project timeline and share it with the team by EOD.", time: "3:20" },
  { speaker: "Alice Chen", text: "Perfect. Next up - budget review for Q2. We have a 15% increase allocated...", time: "4:00" },
];

export default function MeetingDetailPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Back button */}
      <Link href="/meetings" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to Meetings
      </Link>

      {/* Meeting header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-2xl font-bold">Q1 Product Roadmap Review</h1>
            <Badge variant="success">Completed</Badge>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> March 15, 2024</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 45 min</span>
            <span className="flex items-center gap-1"><Users className="h-4 w-4" /> 8 participants</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" leftIcon={<Download className="h-4 w-4" />}>Export</Button>
          <Button variant="outline" size="sm" leftIcon={<Share2 className="h-4 w-4" />}>Share</Button>
          <Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border pb-px">
        {["Transcript", "Summary", "Action Items", "Analytics"].map((tab) => (
          <button key={tab} className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
            tab === "Transcript" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
          }`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Transcript */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {mockTranscript.map((entry, i) => (
            <Card key={i}>
              <div className="flex items-start gap-3">
                <Avatar name={entry.speaker} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">{entry.speaker}</span>
                    <span className="text-xs text-muted-foreground">{entry.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{entry.text}</p>
                </div>
                <button className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
                  <MessageSquare className="h-3.5 w-3.5" />
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Side panel */}
        <div className="space-y-4">
          <Card>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <CheckSquare className="h-4 w-4 text-primary" />
              Action Items
            </h3>
            <div className="space-y-3">
              {[
                { text: "Finalize design specs", assignee: "Alice", priority: "high" },
                { text: "Set up testing environment", assignee: "Bob", priority: "medium" },
                { text: "Update project timeline", assignee: "Sarah", priority: "high" },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-2">
                  <input type="checkbox" className="mt-0.5 rounded border-border" />
                  <div>
                    <p className="text-sm">{item.text}</p>
                    <p className="text-xs text-muted-foreground">@{item.assignee} • {item.priority}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              AI Summary
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Team reviewed Q1 roadmap milestones and deliverables. Key decision to extend testing phase by 1 week. 
              Three critical bugs identified that need immediate attention. Mobile app redesign prioritized as Q1 focus area.
            </p>
          </Card>

          <Card>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Mic className="h-4 w-4 text-primary" />
              Speaking Time
            </h3>
            <div className="space-y-2">
              {[
                { name: "Alice Chen", percentage: 35 },
                { name: "Sarah Miller", percentage: 28 },
                { name: "Bob Zhang", percentage: 22 },
                { name: "Others", percentage: 15 },
              ].map((speaker) => (
                <div key={speaker.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{speaker.name}</span>
                    <span className="text-muted-foreground">{speaker.percentage}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${speaker.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

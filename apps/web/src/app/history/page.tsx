"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SearchInput } from "@/components/ui/Input";
import {
  History,
  Clock,
  Video,
  MessageSquare,
  Download,
  Trash2,
  Calendar,
} from "lucide-react";

const historyItems = [
  { date: "Today", meetings: [{ title: "Q1 Roadmap Review", time: "10:00 AM", duration: "45 min", action: "Summarized" }, { title: "Team Standup", time: "9:00 AM", duration: "15 min", action: "Summarized" }] },
  { date: "Yesterday", meetings: [{ title: "Sprint Planning", time: "2:00 PM", duration: "60 min", action: "Summarized" }, { title: "Design Review", time: "11:00 AM", duration: "30 min", action: "Tasks Extracted" }] },
  { date: "Mar 13", meetings: [{ title: "Client Call - Acme Corp", time: "3:00 PM", duration: "45 min", action: "Summarized" }, { title: "Product Demo Prep", time: "1:00 PM", duration: "60 min", action: "Drafting..." }] },
];

export default function HistoryPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">History</h1>
          <p className="text-muted-foreground">Browse your meeting history and past sessions</p>
        </div>
      </div>

      <SearchInput className="max-w-md" placeholder="Search history..." />

      <div className="space-y-8">
        {historyItems.map((group) => (
          <div key={group.date}>
            <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {group.date}
            </h3>
            <div className="space-y-2">
              {group.meetings.map((meeting) => (
                <Card key={meeting.title} hover>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Video className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium text-sm">{meeting.title}</h4>
                        <p className="text-xs text-muted-foreground">
                          {meeting.time} • {meeting.duration}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="primary" size="sm">{meeting.action}</Badge>
                      <button className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
                        <Download className="h-4 w-4" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground hover:text-red-400">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

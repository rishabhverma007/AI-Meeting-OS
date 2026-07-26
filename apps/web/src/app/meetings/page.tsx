"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import {
  Video,
  Plus,
  MoreVertical,
  Clock,
  Users,
  FileText,
  CheckSquare,
  Filter,
  Calendar,
} from "lucide-react";

const meetings = [
  {
    id: "1",
    title: "Q1 Product Roadmap Review",
    date: "2024-03-15",
    time: "10:00 AM",
    duration: "45 min",
    participants: 8,
    status: "completed",
    hasSummary: true,
    actionItems: 5,
  },
  {
    id: "2",
    title: "Sprint Planning - Week 12",
    date: "2024-03-14",
    time: "2:00 PM",
    duration: "60 min",
    participants: 12,
    status: "completed",
    hasSummary: true,
    actionItems: 8,
  },
  {
    id: "3",
    title: "UI/UX Design Critique",
    date: "2024-03-13",
    time: "11:00 AM",
    duration: "30 min",
    participants: 5,
    status: "completed",
    hasSummary: true,
    actionItems: 3,
  },
  {
    id: "4",
    title: "Weekly Team Standup",
    date: "2024-03-15",
    time: "9:00 AM",
    duration: "15 min",
    participants: 15,
    status: "active",
    hasSummary: false,
    actionItems: 0,
  },
];

export default function MeetingsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Meetings</h1>
          <p className="text-muted-foreground">Manage and review your meetings</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />}>Filter</Button>
          <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>New Meeting</Button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <SearchInput className="max-w-md" placeholder="Search meetings..." />
        <div className="flex gap-2">
          {["All", "Active", "Scheduled", "Completed"].map((filter) => (
            <button
              key={filter}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                filter === "All"
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {meetings.map((meeting) => (
          <Card key={meeting.id} hover>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{meeting.title}</h3>
                    <Badge variant={meeting.status === "completed" ? "success" : "warning"}>
                      {meeting.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" /> {meeting.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {meeting.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" /> {meeting.participants}
                    </span>
                    {meeting.hasSummary && (
                      <span className="flex items-center gap-1">
                        <FileText className="h-3 w-3" /> Summary
                      </span>
                    )}
                    {meeting.actionItems > 0 && (
                      <span className="flex items-center gap-1">
                        <CheckSquare className="h-3 w-3" /> {meeting.actionItems} items
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button className="p-2 rounded-lg hover:bg-accent text-muted-foreground">
                <MoreVertical className="h-4 w-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}

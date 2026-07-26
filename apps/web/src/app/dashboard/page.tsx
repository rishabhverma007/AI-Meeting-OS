"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card, GlassCard } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  Video,
  Clock,
  CheckSquare,
  TrendingUp,
  Calendar,
  Plus,
  ArrowRight,
  BarChart3,
  Brain,
  Users,
  MessageSquare,
  FileText,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = [
  { name: "Mon", meetings: 3, duration: 120 },
  { name: "Tue", meetings: 5, duration: 200 },
  { name: "Wed", meetings: 2, duration: 90 },
  { name: "Thu", meetings: 4, duration: 160 },
  { name: "Fri", meetings: 6, duration: 240 },
  { name: "Sat", meetings: 1, duration: 30 },
  { name: "Sun", meetings: 0, duration: 0 },
];

export default function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Your meeting intelligence overview</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" leftIcon={<Calendar className="h-4 w-4" />}>
            Schedule
          </Button>
          <Button variant="primary" leftIcon={<Video className="h-4 w-4" />}>
            New Meeting
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="flex items-center justify-between mb-3">
                <div className={`h-10 w-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                  {stat.icon}
                </div>
                <Badge variant={stat.trend === "up" ? "success" : "warning"}>{stat.change}</Badge>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold">Meeting Activity</h3>
            <Badge variant="primary">This Week</Badge>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="meetingGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="durationGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="meetings"
                  stroke="#818cf8"
                  fill="url(#meetingGrad)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="duration"
                  stroke="#34d399"
                  fill="url(#durationGrad)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold">Top Topics</h3>
            <Badge variant="primary">This Month</Badge>
          </div>
          <div className="space-y-4">
            {topTopics.map((topic) => (
              <div key={topic.name} className="flex items-center justify-between">
                <span className="text-sm">{topic.name}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-1.5 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-premium"
                      style={{ width: `${topic.percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-8 text-right">{topic.count}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Meetings & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Recent Meetings</h3>
              <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                View All
              </Button>
            </div>
            <div className="space-y-3">
              {recentMeetings.map((meeting) => (
                <div
                  key={meeting.title}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-accent transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Video className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{meeting.title}</p>
                      <p className="text-xs text-muted-foreground">{meeting.date} • {meeting.duration}</p>
                    </div>
                  </div>
                  <Badge variant={meeting.status === "completed" ? "success" : "warning"}>
                    {meeting.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <Card>
            <h3 className="font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-accent transition-colors text-left"
                >
                  <div className={`h-9 w-9 rounded-lg ${action.color} flex items-center justify-center`}>
                    {action.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{action.label}</p>
                    <p className="text-xs text-muted-foreground">{action.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}

const stats = [
  { label: "Total Meetings", value: "42", icon: <Video className="h-5 w-5 text-primary" />, color: "bg-primary/10", change: "+12%", trend: "up" },
  { label: "Hours Recorded", value: "26h", icon: <Clock className="h-5 w-5 text-emerald-400" />, color: "bg-emerald-500/10", change: "+8%", trend: "up" },
  { label: "Action Items", value: "128", icon: <CheckSquare className="h-5 w-5 text-amber-400" />, color: "bg-amber-500/10", change: "89 done", trend: "up" },
  { label: "Productivity", value: "82%", icon: <TrendingUp className="h-5 w-5 text-rose-400" />, color: "bg-rose-500/10", change: "+5%", trend: "up" },
];

const topTopics = [
  { name: "Product Development", count: 15, percentage: 80 },
  { name: "Sprint Planning", count: 12, percentage: 65 },
  { name: "Design Review", count: 10, percentage: 55 },
  { name: "Strategy", count: 8, percentage: 45 },
  { name: "Client Calls", count: 6, percentage: 35 },
];

const recentMeetings = [
  { title: "Q1 Product Roadmap Review", date: "Today", duration: "45 min", status: "completed" },
  { title: "Sprint Planning - Week 12", date: "Yesterday", duration: "60 min", status: "completed" },
  { title: "UI/UX Design Critique", date: "2 days ago", duration: "30 min", status: "completed" },
  { title: "Weekly Team Standup", date: "Today at 10am", duration: "15 min", status: "active" },
];

const quickActions = [
  { label: "Start Meeting", description: "Begin recording with AI", icon: <Video className="h-4 w-4 text-primary" />, color: "bg-primary/10" },
  { label: "Upload Document", description: "Add to knowledge base", icon: <FileText className="h-4 w-4 text-emerald-400" />, color: "bg-emerald-500/10" },
  { label: "Chat with AI", description: "Ask questions, get help", icon: <Brain className="h-4 w-4 text-purple-400" />, color: "bg-purple-500/10" },
  { label: "View Reports", description: "Deep analytics & insights", icon: <BarChart3 className="h-4 w-4 text-amber-400" />, color: "bg-amber-500/10" },
];

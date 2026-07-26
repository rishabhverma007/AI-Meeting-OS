"use client";

import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SearchInput } from "@/components/ui/Input";
import {
  Upload,
  FileText,
  Search,
  Trash2,
  Download,
  File,
  FileSpreadsheet,
  FileImage,
  Link as LinkIcon,
} from "lucide-react";

const documents = [
  { name: "Q1 Product Roadmap.pdf", type: "pdf", size: "2.4 MB", status: "ready", chunks: 24, date: "2 hours ago" },
  { name: "Engineering Spec.docx", type: "docx", size: "1.8 MB", status: "ready", chunks: 18, date: "1 day ago" },
  { name: "Meeting Notes - Sprint Planning.md", type: "markdown", size: "12 KB", status: "ready", chunks: 3, date: "2 days ago" },
  { name: "Competitor Analysis.xlsx", type: "csv", size: "856 KB", status: "processing", chunks: 0, date: "Just now" },
  { name: "Design Mockups.png", type: "image", size: "3.2 MB", status: "ready", chunks: 1, date: "3 days ago" },
  { name: "API Documentation.txt", type: "txt", size: "45 KB", status: "ready", chunks: 6, date: "5 days ago" },
];

const typeIcons = {
  pdf: <FileText className="h-5 w-5 text-red-400" />,
  docx: <FileText className="h-5 w-5 text-blue-400" />,
  markdown: <File className="h-5 w-5 text-purple-400" />,
  csv: <FileSpreadsheet className="h-5 w-5 text-emerald-400" />,
  image: <FileImage className="h-5 w-5 text-amber-400" />,
  txt: <File className="h-5 w-5 text-muted-foreground" />,
};

export default function KnowledgeBasePage() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Knowledge Base</h1>
          <p className="text-muted-foreground">Upload documents for AI-powered search and retrieval</p>
        </div>
        <Button variant="primary" leftIcon={<Upload className="h-4 w-4" />}>Upload Document</Button>
      </div>

      <div className="glass-card p-8 text-center">
        <div className="max-w-lg mx-auto">
          <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <Upload className="h-8 w-8 text-primary" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Drop files here or click to upload</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Supports PDF, DOCX, PPTX, TXT, Markdown, CSV, and images
          </p>
          <Button variant="outline" leftIcon={<Upload className="h-4 w-4" />}>Choose Files</Button>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <SearchInput className="max-w-md" placeholder="Search documents..." />
        <Button variant="ghost" size="sm" leftIcon={<Search className="h-4 w-4" />}>Semantic Search</Button>
      </div>

      <div className="grid gap-3">
        {documents.map((doc) => (
          <Card key={doc.name} hover>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-muted flex items-center justify-center">
                  {typeIcons[doc.type as keyof typeof typeIcons]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-sm">{doc.name}</h3>
                    <Badge variant={doc.status === "ready" ? "success" : "warning"} size="sm">
                      {doc.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {doc.size} • {doc.chunks > 0 ? `${doc.chunks} chunks` : "Processing..."} • {doc.date}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-lg hover:bg-accent text-muted-foreground">
                  <Download className="h-4 w-4" />
                </button>
                <button className="p-2 rounded-lg hover:bg-accent text-muted-foreground hover:text-red-400">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}

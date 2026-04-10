"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";

export default function MarkdownPreview() {
  const [input, setInput] = useState("# Hello ToolFusion");

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <ToolTextarea value={input} onChange={setInput} />

      <div className="prose max-w-none rounded-2xl border border-gray-200 bg-gray-50 p-4 text-gray-900">
        <ReactMarkdown>{input}</ReactMarkdown>
      </div>
    </div>
  );
}
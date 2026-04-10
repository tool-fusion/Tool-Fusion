"use client";

import { useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";

export default function SlugGenerator() {
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);

  const slug = text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

  const copyOutput = async () => {
    if (!slug) return;
    await navigator.clipboard.writeText(slug);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <ToolTextarea
        value={text}
        onChange={setText}
        placeholder="Type text here..."
        rows={4}
      />

      <div className="mt-4">
        <ToolButton onClick={copyOutput} variant="secondary">
          Copy Result
        </ToolButton>
      </div>

      <ToolOutput>{slug || "your-slug-will-appear-here"}</ToolOutput>

      {copied && (
        <p className="mt-3 text-sm text-green-600">Slug copied to clipboard</p>
      )}
    </div>
  );
}
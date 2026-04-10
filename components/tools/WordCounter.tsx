"use client";

import { useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolStatCard from "@/components/tool-ui/ToolStatCard";

export default function WordCounter() {
  const [text, setText] = useState("");

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;

  return (
    <div>
      <ToolTextarea
        value={text}
        onChange={setText}
        placeholder="Type or paste your text here..."
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <ToolStatCard label="Words" value={wordCount} />
        <ToolStatCard label="Characters" value={charCount} />
      </div>
    </div>
  );
}
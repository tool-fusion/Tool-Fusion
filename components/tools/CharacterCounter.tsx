"use client";

import { useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolStatCard from "@/components/tool-ui/ToolStatCard";

export default function CharacterCounter() {
  const [text, setText] = useState("");

  const charCount = text.length;
  const charNoSpaces = text.replace(/\s/g, "").length;

  return (
    <div>
      <ToolTextarea
        value={text}
        onChange={setText}
        placeholder="Type or paste your text here..."
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <ToolStatCard label="Characters" value={charCount} />
        <ToolStatCard label="Without spaces" value={charNoSpaces} />
      </div>
    </div>
  );
}
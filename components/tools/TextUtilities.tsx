"use client";

import { useMemo, useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";

type Mode =
  | "line-counter"
  | "sentence-counter"
  | "paragraph-counter"
  | "reading-time"
  | "remove-line-breaks";

type Props = {
  mode: Mode;
};

function getResult(text: string, mode: Mode) {
  switch (mode) {
    case "line-counter": {
      if (!text) return "0";
      return String(text.split(/\r?\n/).length);
    }

    case "sentence-counter": {
      const sentences = text
        .split(/[.!?]+/)
        .map((item) => item.trim())
        .filter(Boolean);
      return String(sentences.length);
    }

    case "paragraph-counter": {
      const paragraphs = text
        .split(/\n\s*\n/)
        .map((item) => item.trim())
        .filter(Boolean);
      return String(paragraphs.length);
    }

    case "reading-time": {
      const words = text.trim() ? text.trim().split(/\s+/).length : 0;
      const minutes = Math.max(1, Math.ceil(words / 200));
      return `${minutes} min read`;
    }

    case "remove-line-breaks": {
      return text.replace(/\r?\n+/g, " ").replace(/\s+/g, " ").trim();
    }

    default:
      return "";
  }
}

export default function TextUtilities({ mode }: Props) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => getResult(input, mode), [input, mode]);

  const copyOutput = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const isCountMode =
    mode === "line-counter" ||
    mode === "sentence-counter" ||
    mode === "paragraph-counter" ||
    mode === "reading-time";

  return (
    <div>
      <ToolTextarea
        value={input}
        onChange={setInput}
        placeholder="Type or paste your text here..."
      />

      <div className="mt-4 flex gap-4">
        <ToolButton onClick={copyOutput} variant="secondary">
          Copy Result
        </ToolButton>
      </div>

      <ToolOutput>
        {isCountMode ? output || "0" : output || "Result will appear here"}
      </ToolOutput>

      {copied && (
        <p className="mt-3 text-sm text-green-600">Result copied to clipboard</p>
      )}
    </div>
  );
}
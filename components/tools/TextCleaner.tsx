"use client";

import { useMemo, useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";

type Mode =
  | "remove-empty-lines"
  | "duplicate-line-remover"
  | "line-numbering"
  | "remove-line-breaks"
  | "sort-lines"
  | "randomize-lines";

type Props = {
  mode: Mode;
};

function cleanText(text: string, mode: Mode) {
  const lines = text.split(/\r?\n/);

  switch (mode) {
    case "remove-empty-lines":
      return lines.filter((line) => line.trim() !== "").join("\n");

    case "duplicate-line-remover":
      return Array.from(new Set(lines)).join("\n");

    case "line-numbering":
      return lines.map((line, index) => `${index + 1}. ${line}`).join("\n");

    case "remove-line-breaks":
      return text.replace(/\r?\n+/g, " ").replace(/\s+/g, " ").trim();

    case "sort-lines":
      return [...lines].sort().join("\n");

    case "randomize-lines":
      return [...lines].sort(() => Math.random() - 0.5).join("\n");

    default:
      return text;
  }
}

export default function TextCleaner({ mode }: Props) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => cleanText(input, mode), [input, mode]);

  const copyOutput = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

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

      <ToolOutput>{output || "Result will appear here"}</ToolOutput>

      {copied && (
        <p className="mt-3 text-sm text-green-600">Result copied to clipboard</p>
      )}
    </div>
  );
}
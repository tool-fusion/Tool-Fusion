"use client";

import { useMemo, useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";

type Mode =
  | "reverse"
  | "uppercase"
  | "lowercase"
  | "remove-extra-spaces"
  | "capitalize";

type Props = {
  mode: Mode;
};

function transformText(text: string, mode: Mode) {
  switch (mode) {
    case "reverse":
      return text.split("").reverse().join("");

    case "uppercase":
      return text.toUpperCase();

    case "lowercase":
      return text.toLowerCase();

    case "remove-extra-spaces":
      return text.replace(/\s+/g, " ").trim();

    case "capitalize":
      return text.replace(/\b\w/g, (char) => char.toUpperCase());

    default:
      return text;
  }
}

export default function TextTransformer({ mode }: Props) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => transformText(input, mode), [input, mode]);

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
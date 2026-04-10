"use client";

import { useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";

type Props = {
  mode: "encode" | "decode";
};

export default function UrlEncoderDecoder({ mode }: Props) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const result = (() => {
    try {
      return mode === "encode"
        ? encodeURIComponent(input)
        : decodeURIComponent(input || "");
    } catch {
      return mode === "decode" ? "Invalid encoded URL" : "Failed to encode text";
    }
  })();

  const copyOutput = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <ToolTextarea
        value={input}
        onChange={setInput}
        placeholder={
          mode === "encode"
            ? "Enter text or URL to encode..."
            : "Enter encoded URL to decode..."
        }
        rows={6}
      />

      <div className="mt-4">
        <ToolButton onClick={copyOutput} variant="secondary">
          Copy Result
        </ToolButton>
      </div>

      <ToolOutput>{result || "Result will appear here"}</ToolOutput>

      {copied && (
        <p className="mt-3 text-sm text-green-600">Result copied to clipboard</p>
      )}
    </div>
  );
}
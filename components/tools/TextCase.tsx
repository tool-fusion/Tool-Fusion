"use client";

import { useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function TextCase() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("text-case");

  const toUpper = async () => {
    await runWithUsage(async () => {
      setOutput(input.toUpperCase());
      setCopied(false);
    });
  };

  const toLower = async () => {
    await runWithUsage(async () => {
      setOutput(input.toLowerCase());
      setCopied(false);
    });
  };

  const copyOutput = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <>
      <UsageLimitModal
        open={showLimitModal}
        onClose={closeLimitModal}
        onUpgrade={goToUpgrade}
        plan={limitInfo.plan}
        limit={limitInfo.limit}
      />

      <div>
        <ToolTextarea
          value={input}
          onChange={setInput}
          placeholder="Type or paste your text here..."
        />

        <div className="mt-4 flex flex-wrap gap-4">
          <ToolButton onClick={toUpper}>UPPERCASE</ToolButton>
          <ToolButton onClick={toLower} variant="secondary">
            lowercase
          </ToolButton>
          <ToolButton onClick={copyOutput} variant="secondary">
            Copy Result
          </ToolButton>
        </div>

        <ToolOutput>{output || "Converted text will appear here"}</ToolOutput>

        {copied && (
          <p className="mt-3 text-sm text-green-600">Result copied to clipboard</p>
        )}
      </div>
    </>
  );
}
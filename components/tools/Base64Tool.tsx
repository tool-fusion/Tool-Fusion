"use client";

import { useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("base64-tool");

  const encode = async () => {
    await runWithUsage(async () => {
      try {
        setOutput(btoa(input));
        setCopied(false);
      } catch {
        setOutput("Unable to encode text");
        setCopied(false);
      }
    });
  };

  const decode = async () => {
    await runWithUsage(async () => {
      try {
        setOutput(atob(input));
        setCopied(false);
      } catch {
        setOutput("Invalid Base64");
        setCopied(false);
      }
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
          placeholder="Enter text or Base64 here..."
        />

        <div className="mt-4 flex flex-wrap gap-4">
          <ToolButton onClick={encode}>Encode</ToolButton>
          <ToolButton onClick={decode} variant="secondary">
            Decode
          </ToolButton>
          <ToolButton onClick={copyOutput} variant="secondary">
            Copy
          </ToolButton>
        </div>

        <ToolOutput>{output || "Result will appear here"}</ToolOutput>

        {copied && (
          <p className="mt-3 text-sm text-green-600">Result copied to clipboard</p>
        )}
      </div>
    </>
  );
}
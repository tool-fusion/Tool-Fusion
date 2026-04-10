"use client";

import { useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("json-formatter");

  const formatJson = async () => {
    await runWithUsage(async () => {
      try {
        const parsed = JSON.parse(input);
        const formatted = JSON.stringify(parsed, null, 2);
        setOutput(formatted);
        setCopied(false);
      } catch {
        setOutput("Invalid JSON");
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
          placeholder='{"name":"ToolFusion","type":"website"}'
        />

        <div className="mt-4 flex flex-wrap gap-4">
          <ToolButton onClick={formatJson}>Format JSON</ToolButton>
          <ToolButton onClick={copyOutput} variant="secondary">
            Copy JSON
          </ToolButton>
        </div>

        <ToolOutput>{output || "Formatted JSON will appear here"}</ToolOutput>

        {copied && (
          <p className="mt-3 text-sm text-green-600">JSON copied to clipboard</p>
        )}
      </div>
    </>
  );
}
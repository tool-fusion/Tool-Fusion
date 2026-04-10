"use client";

import { useState } from "react";
import ToolInput from "@/components/tool-ui/ToolInput";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function TimestampConverter() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("timestamp-converter");

  const convertTimestamp = async () => {
    await runWithUsage(async () => {
      const value = Number(input);

      if (Number.isNaN(value)) {
        setError("Please enter a valid timestamp");
        setResult("");
        return;
      }

      const date = new Date(value * 1000);

      if (isNaN(date.getTime())) {
        setError("Invalid timestamp");
        setResult("");
        return;
      }

      setResult(date.toString());
      setError("");
    });
  };

  const getCurrentTimestamp = async () => {
    await runWithUsage(async () => {
      const now = Math.floor(Date.now() / 1000);
      setInput(String(now));
      setResult(new Date(now * 1000).toString());
      setError("");
    });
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
        <ToolInput
          value={input}
          onChange={setInput}
          placeholder="Enter Unix timestamp..."
        />

        <div className="mt-4 flex flex-wrap gap-4">
          <ToolButton onClick={convertTimestamp}>Convert</ToolButton>
          <ToolButton onClick={getCurrentTimestamp} variant="secondary">
            Current Timestamp
          </ToolButton>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <ToolOutput>{result || "Converted date will appear here"}</ToolOutput>
      </div>
    </>
  );
}
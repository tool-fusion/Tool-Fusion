"use client";

import { useState } from "react";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function UuidGenerator() {
  const [uuid, setUuid] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("uuid-generator");

  const generateUuid = async () => {
    await runWithUsage(async () => {
      const newUuid = crypto.randomUUID();
      setUuid(newUuid);
      setCopied(false);
    });
  };

  const copyUuid = async () => {
    if (!uuid) return;
    await navigator.clipboard.writeText(uuid);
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
        <div className="flex flex-wrap gap-4">
          <ToolButton onClick={generateUuid}>Generate UUID</ToolButton>
          <ToolButton onClick={copyUuid} variant="secondary">
            Copy
          </ToolButton>
        </div>

        <ToolOutput>{uuid || "Your UUID will appear here"}</ToolOutput>

        {copied && (
          <p className="mt-3 text-sm text-green-600">UUID copied to clipboard</p>
        )}
      </div>
    </>
  );
}
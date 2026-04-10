"use client";

import { useState } from "react";
import ToolButton from "@/components/tool-ui/ToolButton";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("password-generator");

  const generatePassword = async () => {
    await runWithUsage(async () => {
      const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
      let result = "";

      for (let i = 0; i < 12; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }

      setPassword(result);
      setCopied(false);
    });
  };

  const copyPassword = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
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
          <ToolButton onClick={generatePassword}>Generate Password</ToolButton>
          <ToolButton onClick={copyPassword} variant="secondary">
            Copy
          </ToolButton>
        </div>

        <ToolOutput>{password || "Generated password will appear here"}</ToolOutput>

        {copied && (
          <p className="mt-3 text-sm text-green-600">
            Password copied to clipboard
          </p>
        )}
      </div>
    </>
  );
}
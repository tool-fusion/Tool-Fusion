"use client";

import { useState } from "react";
import ToolInput from "@/components/tool-ui/ToolInput";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function RandomNumberGenerator() {
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState("");

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("random-number-generator");

  const generateNumber = async () => {
    await runWithUsage(async () => {
      const minNum = Number(min);
      const maxNum = Number(max);

      if (Number.isNaN(minNum) || Number.isNaN(maxNum)) {
        setError("Please enter valid numbers.");
        setResult(null);
        return;
      }

      if (minNum > maxNum) {
        setError("Minimum cannot be greater than maximum.");
        setResult(null);
        return;
      }

      const random =
        Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

      setResult(random);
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
        <div className="grid gap-4 sm:grid-cols-2">
          <ToolInput
            type="number"
            value={min}
            onChange={setMin}
            placeholder="Minimum"
          />
          <ToolInput
            type="number"
            value={max}
            onChange={setMax}
            placeholder="Maximum"
          />
        </div>

        <div className="mt-4">
          <ToolButton onClick={generateNumber}>Generate Number</ToolButton>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <ToolOutput>
          {result !== null ? result : "Generated number will appear here"}
        </ToolOutput>
      </div>
    </>
  );
}
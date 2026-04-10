"use client";

import { useState } from "react";
import ToolInput from "@/components/tool-ui/ToolInput";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function NumberListGenerator() {
  const [count, setCount] = useState("5");
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("number-list-generator");

  const generate = async () => {
    await runWithUsage(async () => {
      const parsedCount = Number(count);
      const parsedMin = Number(min);
      const parsedMax = Number(max);

      if (
        Number.isNaN(parsedCount) ||
        Number.isNaN(parsedMin) ||
        Number.isNaN(parsedMax)
      ) {
        setError("Please enter valid numbers in all fields.");
        setResult("");
        return;
      }

      if (parsedCount < 1) {
        setError("The amount of numbers must be at least 1.");
        setResult("");
        return;
      }

      if (parsedMin > parsedMax) {
        setError("Minimum value cannot be greater than maximum value.");
        setResult("");
        return;
      }

      const values = Array.from({ length: parsedCount }, () => {
        return Math.floor(Math.random() * (parsedMax - parsedMin + 1)) + parsedMin;
      });

      setResult(values.join("\n"));
      setError("");
      setCopied(false);
    });
  };

  const copy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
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
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              How many numbers
            </label>
            <ToolInput
              type="number"
              value={count}
              onChange={setCount}
              placeholder="Example: 5"
            />
            <p className="mt-2 text-sm text-gray-500">
              The amount of random numbers to generate.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Minimum value
            </label>
            <ToolInput
              type="number"
              value={min}
              onChange={setMin}
              placeholder="Example: 1"
            />
            <p className="mt-2 text-sm text-gray-500">
              The smallest number allowed in the list.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Maximum value
            </label>
            <ToolInput
              type="number"
              value={max}
              onChange={setMax}
              placeholder="Example: 100"
            />
            <p className="mt-2 text-sm text-gray-500">
              The biggest number allowed in the list.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <ToolButton onClick={generate}>Generate</ToolButton>
          <ToolButton onClick={copy} variant="secondary">
            Copy
          </ToolButton>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <ToolOutput>{result || "Generated numbers will appear here"}</ToolOutput>

        {copied && (
          <p className="mt-3 text-sm text-green-600">Numbers copied to clipboard</p>
        )}

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">
            How to use this number list generator
          </h2>
          <p className="mt-4 text-gray-600">
            Choose how many numbers you want, then set the minimum and maximum values.
            The generator will create random numbers inside that range.
          </p>
        </section>
      </div>
    </>
  );
}
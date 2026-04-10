"use client";

import { useMemo, useState } from "react";
import ToolInput from "@/components/tool-ui/ToolInput";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function AdvancedPasswordGenerator() {
  const [length, setLength] = useState("20");
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("advanced-password-generator");

  const parsedLength = useMemo(() => Math.max(0, Number(length) || 0), [length]);

  const generate = async () => {
    await runWithUsage(async () => {
      if (parsedLength < 8) {
        setError("Password length cannot be less than 8 characters.");
        setResult("");
        return;
      }

      const pools: string[] = [];

      if (includeUppercase) pools.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
      if (includeLowercase) pools.push("abcdefghijkmnopqrstuvwxyz");
      if (includeNumbers) pools.push("23456789");
      if (includeSymbols) pools.push("!@#$%^&*()-_=+");

      if (pools.length === 0) {
        setError("Select at least one character type.");
        setResult("");
        return;
      }

      const allChars = pools.join("");
      let password = "";

      for (const pool of pools) {
        password += pool[Math.floor(Math.random() * pool.length)];
      }

      for (let i = password.length; i < parsedLength; i++) {
        password += allChars[Math.floor(Math.random() * allChars.length)];
      }

      password = password
        .split("")
        .sort(() => Math.random() - 0.5)
        .join("");

      setResult(password);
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
        <div className="max-w-xs">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Password length
          </label>
          <ToolInput
            type="number"
            value={length}
            onChange={setLength}
            placeholder="Minimum 8"
          />
          <p className="mt-2 text-sm text-gray-500">
            Minimum allowed length is 8 characters.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <label className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
            />
            <span className="text-sm text-gray-700">Include uppercase letters</span>
          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={(e) => setIncludeLowercase(e.target.checked)}
            />
            <span className="text-sm text-gray-700">Include lowercase letters</span>
          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
            />
            <span className="text-sm text-gray-700">Include numbers</span>
          </label>

          <label className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
            />
            <span className="text-sm text-gray-700">Include symbols</span>
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          <ToolButton onClick={generate}>Generate</ToolButton>
          <ToolButton onClick={copy} variant="secondary">
            Copy
          </ToolButton>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <ToolOutput>{result || "Generated password will appear here"}</ToolOutput>

        {copied && (
          <p className="mt-3 text-sm text-green-600">Password copied to clipboard</p>
        )}

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">
            How this password generator works
          </h2>
          <p className="mt-4 text-gray-600">
            Choose the password length and select which character types to include:
            uppercase letters, lowercase letters, numbers, and symbols.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-gray-900">
            Important rule
          </h2>
          <p className="mt-4 text-gray-600">
            Passwords shorter than 8 characters are not allowed because they are too weak.
          </p>
        </section>
      </div>
    </>
  );
}
"use client";

import { useMemo, useState } from "react";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import ToolInput from "@/components/tool-ui/ToolInput";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

type Mode =
  | "lorem"
  | "username"
  | "number-list"
  | "advanced-password";

type Props = {
  mode: Mode;
};

const adjectives = [
  "cool",
  "fast",
  "smart",
  "wild",
  "dark",
  "bright",
  "silent",
  "rapid",
  "lucky",
  "epic",
  "frozen",
  "golden",
  "shadow",
  "urban",
  "royal",
];

const nouns = [
  "tiger",
  "ninja",
  "coder",
  "lion",
  "dragon",
  "falcon",
  "storm",
  "pixel",
  "wizard",
  "phoenix",
  "wolf",
  "rider",
  "hunter",
  "rocket",
  "forge",
];

const loremSentences = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.",
  "Curabitur pretium tincidunt lacus, sed feugiat sapien varius a.",
  "Integer nec odio praesent libero sed cursus ante dapibus diam.",
  "Nam nec ante sed lacinia urna non tincidunt mattis tortor.",
  "Vestibulum lacinia arcu eget nulla class aptent taciti sociosqu.",
  "Praesent mauris fusce nec tellus sed augue semper porta.",
];

function randomItem<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function generateLoremParagraphs(count: number) {
  return Array.from({ length: count }, () => {
    const sentenceCount = 3 + Math.floor(Math.random() * 4);
    return shuffle(loremSentences).slice(0, sentenceCount).join(" ");
  }).join("\n\n");
}

function generateUsernameList(count: number) {
  return Array.from({ length: count }, () => {
    const adj = randomItem(adjectives);
    const noun = randomItem(nouns);
    const number = Math.floor(100 + Math.random() * 900);
    return `${adj}_${noun}${number}`;
  }).join("\n");
}

function generateNumberList(count: number, min: number, max: number) {
  return Array.from({ length: count }, () => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }).join("\n");
}

function generateAdvancedPassword(length: number) {
  const uppercase = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lowercase = "abcdefghijkmnopqrstuvwxyz";
  const numbers = "23456789";
  const symbols = "!@#$%^&*()-_=+";
  const all = uppercase + lowercase + numbers + symbols;

  let result = "";
  result += randomItem(uppercase.split(""));
  result += randomItem(lowercase.split(""));
  result += randomItem(numbers.split(""));
  result += randomItem(symbols.split(""));

  for (let i = result.length; i < length; i++) {
    result += randomItem(all.split(""));
  }

  return shuffle(result.split("")).join("");
}

export default function Generators({ mode }: Props) {
  const [result, setResult] = useState("");
  const [seed, setSeed] = useState(0);

  const [count, setCount] = useState("5");
  const [length, setLength] = useState("20");
  const [min, setMin] = useState("1");
  const [max, setMax] = useState("100");

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("generators");

  const parsedCount = Math.max(1, Number(count) || 1);
  const parsedLength = Math.max(8, Number(length) || 8);
  const parsedMin = Number(min) || 1;
  const parsedMax = Number(max) || 100;

  const configText = useMemo(() => {
    if (mode === "lorem") return `${parsedCount}-${seed}`;
    if (mode === "username") return `${parsedCount}-${seed}`;
    if (mode === "number-list") return `${parsedCount}-${parsedMin}-${parsedMax}-${seed}`;
    return `${parsedLength}-${seed}`;
  }, [mode, parsedCount, parsedLength, parsedMin, parsedMax, seed]);

  const generate = async () => {
    await runWithUsage(async () => {
      if (mode === "lorem") {
        setResult(generateLoremParagraphs(parsedCount));
        setSeed((s) => s + 1);
        return;
      }

      if (mode === "username") {
        setResult(generateUsernameList(parsedCount));
        setSeed((s) => s + 1);
        return;
      }

      if (mode === "number-list") {
        if (parsedMin > parsedMax) {
          setResult("Minimum cannot be greater than maximum.");
          return;
        }
        setResult(generateNumberList(parsedCount, parsedMin, parsedMax));
        setSeed((s) => s + 1);
        return;
      }

      if (mode === "advanced-password") {
        setResult(generateAdvancedPassword(parsedLength));
        setSeed((s) => s + 1);
      }
    });
  };

  const copy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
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
        {mode === "lorem" && (
          <div className="mb-4 max-w-xs">
            <ToolInput
              type="number"
              value={count}
              onChange={setCount}
              placeholder="Number of paragraphs"
            />
          </div>
        )}

        {mode === "username" && (
          <div className="mb-4 max-w-xs">
            <ToolInput
              type="number"
              value={count}
              onChange={setCount}
              placeholder="Number of usernames"
            />
          </div>
        )}

        {mode === "number-list" && (
          <div className="mb-4 grid gap-4 sm:grid-cols-3">
            <ToolInput
              type="number"
              value={count}
              onChange={setCount}
              placeholder="How many numbers"
            />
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
        )}

        {mode === "advanced-password" && (
          <div className="mb-4 max-w-xs">
            <ToolInput
              type="number"
              value={length}
              onChange={setLength}
              placeholder="Password length"
            />
          </div>
        )}

        <div className="flex flex-wrap gap-4">
          <ToolButton onClick={generate}>Generate</ToolButton>
          <ToolButton onClick={copy} variant="secondary">
            Copy
          </ToolButton>
        </div>

        <ToolOutput>{result || "Generated result will appear here"}</ToolOutput>

        <p className="mt-3 text-xs text-gray-400">{configText}</p>
      </div>
    </>
  );
}
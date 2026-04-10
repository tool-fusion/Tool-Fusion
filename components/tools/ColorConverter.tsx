"use client";

import { useState } from "react";
import ToolInput from "@/components/tool-ui/ToolInput";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

function hexToRgb(hex: string) {
  const cleaned = hex.replace("#", "").trim();

  if (!/^[0-9A-Fa-f]{6}$/.test(cleaned)) return null;

  const r = parseInt(cleaned.slice(0, 2), 16);
  const g = parseInt(cleaned.slice(2, 4), 16);
  const b = parseInt(cleaned.slice(4, 6), 16);

  return `rgb(${r}, ${g}, ${b})`;
}

function rgbToHex(rgb: string) {
  const match = rgb.match(/^\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*$/);
  if (!match) return null;

  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);

  if ([r, g, b].some((value) => value < 0 || value > 255)) return null;

  return (
    "#" +
    [r, g, b]
      .map((value) => value.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

export default function ColorConverter() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [preview, setPreview] = useState("#000000");
  const [error, setError] = useState("");

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("color-converter");

  const convert = async () => {
    await runWithUsage(async () => {
      if (input.startsWith("#")) {
        const rgb = hexToRgb(input);
        if (!rgb) {
          setError("Invalid HEX color");
          setResult("");
          return;
        }
        setResult(rgb);
        setPreview(input);
        setError("");
        return;
      }

      const hex = rgbToHex(input);
      if (!hex) {
        setError("Enter HEX like #FF0000 or RGB like 255,0,0");
        setResult("");
        return;
      }

      setResult(hex);
      setPreview(hex);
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
          placeholder="#FF0000 or 255,0,0"
        />

        <div className="mt-4">
          <ToolButton onClick={convert}>Convert Color</ToolButton>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        <ToolOutput>{result || "Converted color will appear here"}</ToolOutput>

        <div
          className="mt-4 h-20 w-full rounded-2xl border border-gray-200"
          style={{ backgroundColor: preview }}
        />
      </div>
    </>
  );
}
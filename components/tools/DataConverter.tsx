"use client";

import { useMemo, useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";
import ToolOutput from "@/components/tool-ui/ToolOutput";
import ToolButton from "@/components/tool-ui/ToolButton";

type Mode =
  | "csv-to-json"
  | "json-to-csv"
  | "hex-to-rgb"
  | "rgb-to-hex"
  | "html-escape"
  | "html-unescape";

type Props = {
  mode: Mode;
};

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

  const [r, g, b] = [Number(match[1]), Number(match[2]), Number(match[3])];
  if ([r, g, b].some((v) => v < 0 || v > 255)) return null;

  return (
    "#" +
    [r, g, b]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function unescapeHtml(text: string) {
  return text
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&amp;", "&");
}

function csvToJson(csv: string) {
  const lines = csv.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return "[]";

  const headers = lines[0].split(",").map((h) => h.trim());

  const rows = lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim());
    const obj: Record<string, string> = {};

    headers.forEach((header, index) => {
      obj[header] = values[index] ?? "";
    });

    return obj;
  });

  return JSON.stringify(rows, null, 2);
}

function jsonToCsv(json: string) {
  const parsed = JSON.parse(json);

  if (!Array.isArray(parsed) || parsed.length === 0) return "";

  const headers = Object.keys(parsed[0]);
  const rows = parsed.map((item) =>
    headers.map((header) => String(item[header] ?? "")).join(",")
  );

  return [headers.join(","), ...rows].join("\n");
}

function convert(input: string, mode: Mode) {
  switch (mode) {
    case "csv-to-json":
      return csvToJson(input);
    case "json-to-csv":
      return jsonToCsv(input);
    case "hex-to-rgb":
      return hexToRgb(input) ?? "Invalid HEX color";
    case "rgb-to-hex":
      return rgbToHex(input) ?? "Invalid RGB color";
    case "html-escape":
      return escapeHtml(input);
    case "html-unescape":
      return unescapeHtml(input);
    default:
      return "";
  }
}

export default function DataConverter({ mode }: Props) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    try {
      return convert(input, mode);
    } catch {
      return "Invalid input";
    }
  }, [input, mode]);

  const copyOutput = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <ToolTextarea
        value={input}
        onChange={setInput}
        placeholder="Paste your input here..."
      />

      <div className="mt-4 flex flex-wrap gap-4">
        <ToolButton onClick={copyOutput} variant="secondary">
          Copy Result
        </ToolButton>
      </div>

      <ToolOutput>{output || "Result will appear here"}</ToolOutput>

      {copied && (
        <p className="mt-3 text-sm text-green-600">Result copied to clipboard</p>
      )}
    </div>
  );
}
"use client";

import { useState } from "react";
import ToolTextarea from "@/components/tool-ui/ToolTextarea";

export default function TextDiffChecker() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");

  const isSame = left === right;

  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2">
        <ToolTextarea
          value={left}
          onChange={setLeft}
          placeholder="First text..."
        />

        <ToolTextarea
          value={right}
          onChange={setRight}
          placeholder="Second text..."
        />
      </div>

      <div
        className={`mt-6 rounded-2xl p-4 ${
          isSame ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
        }`}
      >
        {isSame ? "The texts are identical" : "The texts are different"}
      </div>
    </div>
  );
}
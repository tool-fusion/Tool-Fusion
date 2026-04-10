"use client";

import React from "react";

export default function ToolButton({
  children,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "bg-black text-white hover:opacity-90 dark:bg-white dark:text-black"
      : "border border-gray-200 bg-white text-gray-900 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900 dark:text-white dark:hover:bg-gray-800";

  return (
    <button
      onClick={onClick}
      className={`rounded-xl px-6 py-3 transition-colors duration-300 ${styles}`}
    >
      {children}
    </button>
  );
}
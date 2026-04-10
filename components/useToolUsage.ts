"use client";

import { useState } from "react";

type UsageCheckResult = {
  allowed: boolean;
  count: number;
  limit: number | null;
  remaining: number | null;
  error?: string;
};

export function useToolUsage(toolSlug: string) {
  const [showLimitModal, setShowLimitModal] = useState(false);
  const [limitInfo, setLimitInfo] = useState<{
    plan: string;
    limit: number | null;
  }>({
    plan: "FREE",
    limit: 5,
  });

  async function checkUsage(): Promise<UsageCheckResult> {
    const res = await fetch("/api/tool-usage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mode: "check", toolSlug }),
    });

    const data = await res.json();

    if (!res.ok) {
      return {
        allowed: false,
        count: 0,
        limit: null,
        remaining: null,
        error: data.error || "Usage check failed",
      };
    }

    return data;
  }

  async function incrementUsage() {
    const res = await fetch("/api/tool-usage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mode: "increment", toolSlug }),
    });

    const data = await res.json();

    if (res.ok) {
      window.dispatchEvent(new Event("usage-updated"));
    }

    return data;
  }

  async function runWithUsage<T>(action: () => Promise<T> | T): Promise<T | null> {
    const check = await checkUsage();

    if (!check.allowed) {
      setLimitInfo({
        plan: check.limit === 200 ? "PRO" : "FREE",
        limit: check.limit,
      });
      setShowLimitModal(true);
      return null;
    }

    const result = await action();
    await incrementUsage();
    return result;
  }

  function closeLimitModal() {
    setShowLimitModal(false);
  }

  function goToUpgrade() {
    window.location.href = `/pricing?tool=${toolSlug}`;
  }

  return {
    checkUsage,
    incrementUsage,
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  };
}
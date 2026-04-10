"use client";

import { useEffect, useState } from "react";

type UsageData = {
  plan: string;
  allowed: boolean;
  count: number;
  limit: number | null;
  remaining: number | null;
};

export default function HeaderUsage() {
  const [data, setData] = useState<UsageData | null>(null);

  async function loadUsage() {
    try {
      const res = await fetch("/api/usage-status", {
        cache: "no-store",
      });

      const json = await res.json();

      if (res.ok) {
        setData(json);
      }
    } catch {
      setData(null);
    }
  }

  useEffect(() => {
    loadUsage();

    function handleUsageUpdated() {
      loadUsage();
    }

    window.addEventListener("usage-updated", handleUsageUpdated);

    return () => {
      window.removeEventListener("usage-updated", handleUsageUpdated);
    };
  }, []);

  if (!data) return null;

  if (data.limit === null) {
    return <span className="text-sm text-gray-600">Unlimited uses</span>;
  }

  return (
    <span className="text-sm text-gray-600">
      {data.remaining}/{data.limit} uses left
    </span>
  );
}
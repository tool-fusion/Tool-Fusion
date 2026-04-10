"use client";

import { useEffect, useState } from "react";

type UsageData = {
  plan: string;
  allowed: boolean;
  count: number;
  limit: number | null;
  remaining: number | null;
};

export default function UsageStatusCard() {
  const [data, setData] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);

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
    } finally {
      setLoading(false);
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

  if (loading) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Daily Usage</p>
        <p className="mt-2 text-sm text-gray-400">Loading...</p>
      </div>
    );
  }

  if (!data) return null;

  if (data.limit === null) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Daily Usage</p>
        <p className="mt-2 text-lg font-semibold text-gray-900">Unlimited</p>
        <p className="mt-1 text-sm text-gray-600">
          Your {data.plan} plan includes unlimited daily usage.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">Daily Usage</p>
      <p className="mt-2 text-lg font-semibold text-gray-900">
        {data.remaining} / {data.limit} uses left today
      </p>
      <p className="mt-1 text-sm text-gray-600">
        You used {data.count} out of {data.limit} uses today.
      </p>
    </div>
  );
}
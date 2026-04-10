"use client";

import { useState } from "react";

type ToastType = "success" | "error";

type ToastState = {
  message: string;
  type: ToastType;
} | null;

function Spinner() {
  return (
    <span
      className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
      aria-hidden="true"
    />
  );
}

function Toast({
  toast,
  onClose,
}: {
  toast: ToastState;
  onClose: () => void;
}) {
  if (!toast) return null;

  const styles =
    toast.type === "success"
      ? "border-green-200 bg-green-50 text-green-700"
      : "border-red-200 bg-red-50 text-red-700";

  return (
    <div className="fixed right-4 top-4 z-50 max-w-sm">
      <div
        className={`rounded-2xl border px-4 py-3 text-sm shadow-lg ${styles}`}
      >
        <div className="flex items-start justify-between gap-3">
          <p>{toast.message}</p>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 text-xs opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export default function NewsletterToggle({
  initialValue,
}: {
  initialValue: boolean;
}) {
  const [enabled, setEnabled] = useState(initialValue);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  function showToast(message: string, type: ToastType) {
    setToast({ message, type });
  }

  async function handleChange(nextValue: boolean) {
    setLoading(true);
    setToast(null);

    try {
      const res = await fetch("/api/update-newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ wantsNewsletter: nextValue }),
      });

      const data = await res.json();

      if (!res.ok) {
        showToast(
          data.details || data.error || "Failed to update newsletter preference.",
          "error"
        );
        setLoading(false);
        return;
      }

      setEnabled(nextValue);
      showToast(
        nextValue
          ? "You are subscribed to updates and news."
          : "You are no longer subscribed to updates and news.",
        "success"
      );
    } catch {
      showToast("Something went wrong.", "error");
    }

    setLoading(false);
  }

  return (
    <>
      <Toast toast={toast} onClose={() => setToast(null)} />

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">Newsletter</p>
        <p className="mt-2 text-sm text-gray-700">
          Choose whether to continue receiving product updates and news.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={loading}
            onClick={() => handleChange(!enabled)}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition ${
              loading
                ? "cursor-not-allowed bg-gray-200 text-gray-500"
                : enabled
                ? "bg-black text-white hover:opacity-90"
                : "bg-gray-100 text-black hover:bg-gray-200"
            }`}
          >
            {loading ? (
              <>
                <Spinner />
                Saving...
              </>
            ) : enabled ? (
              "Subscribed"
            ) : (
              "Not subscribed"
            )}
          </button>

          <span className="text-sm text-gray-500">
            {enabled ? "You will receive updates." : "You will not receive updates."}
          </span>
        </div>
      </div>
    </>
  );
}
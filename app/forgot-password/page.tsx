"use client";

import { useState } from "react";
import ToolLayout from "../../components/tool-ui/ToolLayout";
import ToolInput from "../../components/tool-ui/ToolInput";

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

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  function showToast(message: string, type: ToastType) {
    setToast({ message, type });
  }

  async function handleSubmit() {
    if (!email.trim()) {
      showToast("Please enter your email address.", "error");
      return;
    }

    setLoading(true);
    setToast(null);

    try {
      const res = await fetch("/api/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (!res.ok) {
        showToast(
          data.details || data.error || "Failed to send reset email.",
          "error"
        );
        setLoading(false);
        return;
      }

      showToast(
        "If an account exists for this email, a reset link was sent.",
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

      <ToolLayout
        title="Forgot Password"
        description="Enter your email to receive a password reset link."
      >
        <div className="space-y-4">
          <ToolInput
            value={email}
            onChange={setEmail}
            placeholder="Email"
            type="email"
          />

          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition ${
              loading
                ? "cursor-not-allowed bg-gray-200 text-gray-500"
                : "bg-black text-white hover:opacity-90"
            }`}
          >
            {loading ? (
              <>
                <Spinner />
                Sending reset link...
              </>
            ) : (
              "Send Reset Link"
            )}
          </button>
        </div>
      </ToolLayout>
    </>
  );
}
"use client";

import { useState } from "react";
import ToolLayout from "../../components/tool-ui/ToolLayout";
import ToolInput from "../../components/tool-ui/ToolInput";

type ToastType = "success" | "error";

type ToastState = {
  message: string;
  type: ToastType;
} | null;

function EyeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M10 3C5 3 1.73 7.11.46 9.24a1.5 1.5 0 000 1.52C1.73 12.89 5 17 10 17s8.27-4.11 9.54-6.24a1.5 1.5 0 000-1.52C18.27 7.11 15 3 10 3zm0 11a4 4 0 110-8 4 4 0 010 8z" />
      <path d="M10 8a2 2 0 100 4 2 2 0 000-4z" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3.28 2.22a.75.75 0 10-1.06 1.06l2.02 2.02C2.6 6.58 1.35 8.16.46 9.24a1.5 1.5 0 000 1.52C1.73 12.89 5 17 10 17c2.04 0 3.8-.68 5.27-1.66l1.45 1.44a.75.75 0 101.06-1.06L3.28 2.22zM10 14c-3.77 0-6.43-3.02-7.69-4.76.75-.95 1.76-2.15 3.06-3.08l1.69 1.69A4 4 0 0012.15 13l2.01 2.01A7.76 7.76 0 0110 14z" />
      <path d="M6.7 4.57A7.73 7.73 0 0110 4c5 0 8.27 4.11 9.54 6.24a1.5 1.5 0 010 1.52 18.6 18.6 0 01-2.64 3.14l-1.43-1.43c1.03-.86 1.87-1.93 2.23-2.42C16.43 9.3 13.77 6.28 10 6.28c-.74 0-1.42.12-2.04.34L6.7 4.57z" />
    </svg>
  );
}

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

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [acceptedPrivacyPolicy, setAcceptedPrivacyPolicy] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const passwordsMatch =
    password !== "" &&
    confirmPassword !== "" &&
    password === confirmPassword;

  const canSubmit =
    acceptedTerms &&
    acceptedPrivacyPolicy &&
    firstName.trim() !== "" &&
    lastName.trim() !== "" &&
    email.trim() !== "" &&
    password.length >= 8 &&
    confirmPassword.trim() !== "" &&
    passwordsMatch;

  function showToast(message: string, type: ToastType) {
    setToast({ message, type });
  }

  async function handleRegister() {
    if (!canSubmit) {
      showToast(
        "Please complete all fields and accept Terms & Privacy Policy.",
        "error"
      );
      return;
    }

    setLoading(true);
    setToast(null);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          password,
          confirmPassword,
          acceptedTerms,
          acceptedPrivacyPolicy,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        showToast(
          data.details || data.error || "Registration failed.",
          "error"
        );
        setLoading(false);
        return;
      }

      showToast("Account created successfully. Redirecting...", "success");

      setTimeout(() => {
        window.location.href = "/login";
      }, 900);
    } catch {
      showToast("Something went wrong.", "error");
      setLoading(false);
    }
  }

  return (
    <>
      <Toast toast={toast} onClose={() => setToast(null)} />

      <ToolLayout
        title="Create Account"
        description="Join ToolFusion and unlock powerful tools."
      >
        <div className="space-y-4">
          <ToolInput
            placeholder="First Name"
            value={firstName}
            onChange={setFirstName}
          />

          <ToolInput
            placeholder="Last Name"
            value={lastName}
            onChange={setLastName}
          />

          <ToolInput
            placeholder="Email"
            value={email}
            onChange={setEmail}
            type="email"
          />

          <div className="space-y-2">
            <div className="flex gap-2">
              <div className="flex-1">
                <ToolInput
                  placeholder="Password (min 8 characters)"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={setPassword}
                />
              </div>

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-4 text-gray-700 transition hover:bg-gray-50"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOffIcon /> : <EyeIcon />}
              </button>
            </div>

            <p className="text-sm text-gray-500">
              Password must be at least 8 characters long.
            </p>
          </div>

          <ToolInput
            placeholder="Confirm Password"
            type="password"
            value={confirmPassword}
            onChange={setConfirmPassword}
          />

          {confirmPassword && !passwordsMatch && (
            <p className="text-sm text-red-600">Passwords do not match.</p>
          )}

          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="mt-1"
            />
            <span>
              I agree to the{" "}
              <a href="/terms" className="underline">
                Terms of Use
              </a>
            </span>
          </label>

          <label className="flex items-start gap-2 text-sm">
            <input
              type="checkbox"
              checked={acceptedPrivacyPolicy}
              onChange={(e) => setAcceptedPrivacyPolicy(e.target.checked)}
              className="mt-1"
            />
            <span>
              I agree to the{" "}
              <a href="/privacy" className="underline">
                Privacy Policy
              </a>
            </span>
          </label>

          {!acceptedTerms || !acceptedPrivacyPolicy ? (
            <p className="text-sm text-gray-500">
              You must accept Terms & Privacy Policy to continue.
            </p>
          ) : null}

          <button
            type="button"
            onClick={handleRegister}
            disabled={!canSubmit || loading}
            className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition ${
              !canSubmit || loading
                ? "cursor-not-allowed bg-gray-200 text-gray-500"
                : "bg-black text-white hover:opacity-90"
            }`}
          >
            {loading ? (
              <>
                <Spinner />
                Creating account...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </div>
      </ToolLayout>
    </>
  );
}
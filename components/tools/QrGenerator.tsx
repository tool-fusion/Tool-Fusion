"use client";

import { useState } from "react";
import QRCode from "qrcode";
import ToolInput from "@/components/tool-ui/ToolInput";
import ToolButton from "@/components/tool-ui/ToolButton";
import { useToolUsage } from "@/components/useToolUsage";
import UsageLimitModal from "@/components/UsageLimitModal";

export default function QrGenerator() {
  const [text, setText] = useState("");
  const [qrUrl, setQrUrl] = useState("");
  const [error, setError] = useState("");

  const {
    runWithUsage,
    showLimitModal,
    limitInfo,
    closeLimitModal,
    goToUpgrade,
  } = useToolUsage("qr-generator");

  const generateQr = async () => {
    await runWithUsage(async () => {
      if (!text.trim()) {
        setError("Please enter text or a link");
        setQrUrl("");
        return;
      }

      try {
        const url = await QRCode.toDataURL(text);
        setQrUrl(url);
        setError("");
      } catch {
        setError("Failed to generate QR code");
        setQrUrl("");
      }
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
          value={text}
          onChange={setText}
          placeholder="https://example.com"
        />

        <div className="mt-4">
          <ToolButton onClick={generateQr}>Generate QR</ToolButton>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        {qrUrl && (
          <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <img
              src={qrUrl}
              alt="Generated QR Code"
              className="h-56 w-56 rounded-xl bg-white p-2"
            />

            <div className="mt-4">
              <a
                href={qrUrl}
                download="toolfusion-qr.png"
                className="inline-block rounded-xl bg-black px-5 py-3 text-white transition hover:opacity-90"
              >
                Download QR
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
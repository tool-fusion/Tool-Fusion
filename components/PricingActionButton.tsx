"use client";

import Link from "next/link";

type Props = {
  type: "link" | "checkout" | "disabled";
  href?: string;
  plan?: "PRO" | "TEAM";
  label: string;
  highlighted?: boolean;
};

export default function PricingActionButton({
  type,
  href,
  plan,
  label,
  highlighted = false,
}: Props) {
  const className = `mt-8 inline-flex w-full items-center justify-center rounded-2xl px-5 py-3 text-sm font-medium transition ${
    highlighted
      ? "bg-black text-white hover:opacity-90"
      : "bg-gray-100 text-black hover:bg-gray-200"
  }`;

  async function startCheckout(selectedPlan: "PRO" | "TEAM") {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ plan: selectedPlan }),
    });

    const data = await res.json();

    if (data.url) {
      window.location.href = data.url;
    } else {
      alert(data.details || data.error || "Something went wrong");
    }
  }

  if (type === "disabled") {
    return (
      <button
        disabled
        className="mt-8 inline-flex w-full cursor-not-allowed items-center justify-center rounded-2xl bg-gray-200 px-5 py-3 text-sm font-medium text-gray-500"
      >
        {label}
      </button>
    );
  }

  if (type === "link") {
    return (
      <Link href={href || "/"} className={className}>
        {label}
      </Link>
    );
  }

  return (
    <button onClick={() => plan && startCheckout(plan)} className={className}>
      {label}
    </button>
  );
}
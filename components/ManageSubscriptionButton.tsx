"use client";

export default function ManageSubscriptionButton() {
  async function handleManageSubscription() {
    const res = await fetch("/api/billing/portal", {
      method: "POST",
    });

    const data = await res.json();

    if (data.url) {
      window.location.href = data.url;
    } else {
      alert(data.details || data.error || "Failed to open billing portal.");
    }
  }

  return (
    <button
      onClick={handleManageSubscription}
      className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
    >
      Manage Subscription
    </button>
  );
}
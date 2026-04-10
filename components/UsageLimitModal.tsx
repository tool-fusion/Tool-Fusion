"use client";

type Props = {
  open: boolean;
  onClose: () => void;
  onUpgrade: () => void;
  plan: string;
  limit: number | null;
};

export default function UsageLimitModal({
  open,
  onClose,
  onUpgrade,
  plan,
  limit,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
        <h2 className="text-2xl font-semibold text-gray-900">
          Daily limit reached
        </h2>

        <p className="mt-3 text-sm leading-6 text-gray-600">
          You reached your daily usage limit for the {plan} plan
          {limit !== null ? ` (${limit} uses per day)` : ""}.
        </p>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Upgrade your plan to continue using ToolFusion without interruption.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={onUpgrade}
            className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            Upgrade Plan
          </button>

          <button
            onClick={onClose}
            className="rounded-xl bg-gray-100 px-5 py-3 text-sm font-medium text-black transition hover:bg-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
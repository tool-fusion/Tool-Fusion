import Link from "next/link";
import { getCurrentUserFromCookie } from "../../lib/auth";
import { tools } from "../../data/tools";
import { getRequiredPlan } from "../../lib/tool-access";
import PricingActionButton from "../../components/PricingActionButton";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/ month",
    description: "For casual use and basic tools.",
    features: [
      "Unlimited basic tools",
      "5 advanced tool uses per day",
      "Up to 5MB files",
      "Community support",
    ],
    buttonText: "Start Free",
    buttonHref: "/tools",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$5",
    period: "/ month",
    description: "Best for regular users who want more power.",
    features: [
      "Unlimited advanced tools",
      "No daily limits",
      "Up to 50MB files",
      "No ads",
      "Priority support",
    ],
    buttonText: "Get Pro",
    buttonHref: "/tools",
    highlighted: true,
  },
  {
    name: "Team",
    price: "$10",
    period: "/ month",
    description: "For teams and power users.",
    features: [
      "Everything in Pro",
      "Shared team access",
      "API access later",
      "Up to 200MB files",
      "Early access to new features",
    ],
    buttonText: "Choose Team",
    buttonHref: "/tools",
    highlighted: false,
  },
];

type Props = {
  searchParams: Promise<{
    tool?: string;
    checkout?: string;
  }>;
};

export default async function PricingPage({ searchParams }: Props) {
  const user = await getCurrentUserFromCookie();
  const userPlan = (user?.plan || "FREE") as "FREE" | "PRO" | "TEAM";

  const params = await searchParams;
  const blockedToolSlug = params.tool;
  const checkoutStatus = params.checkout;

  const blockedTool = blockedToolSlug
    ? tools.find((item) => item.slug === blockedToolSlug)
    : null;

  const requiredPlan = blockedToolSlug
    ? getRequiredPlan(blockedToolSlug)
    : null;

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900 dark:bg-zinc-950 dark:text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        
        {checkoutStatus === "cancel" && (
          <div className="mb-6 mx-auto max-w-3xl rounded-2xl border border-yellow-200 bg-yellow-50 px-5 py-4 text-sm text-yellow-800 dark:border-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-300">
            Payment was canceled.
          </div>
        )}

        {blockedTool && requiredPlan && (
          <div className="mb-6 mx-auto max-w-3xl rounded-2xl border border-yellow-300 bg-yellow-50 px-5 py-4 dark:border-yellow-700 dark:bg-yellow-950/30">
            <p className="text-sm font-medium text-yellow-700 dark:text-yellow-300">
              🔒 This tool is locked
            </p>
            <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
              <span className="font-semibold">{blockedTool.name}</span> requires{" "}
              <span className="font-semibold">{requiredPlan}</span>.
            </p>
          </div>
        )}

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
            Pricing
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Simple plans for every type of user
          </h1>

          <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
            Start free, upgrade when you need more power, and unlock premium tools.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:bg-zinc-900 dark:border-gray-800 ${
                plan.highlighted
                  ? "border-black ring-1 ring-black dark:border-white dark:ring-white"
                  : "border-gray-200"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold">{plan.name}</h2>

                  {userPlan === plan.name.toUpperCase() && (
                    <div className="mt-2 text-xs font-medium text-green-600">
                      ✓ Current Plan
                    </div>
                  )}

                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                    {plan.description}
                  </p>
                </div>

                {plan.highlighted && (
                  <span className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white dark:bg-white dark:text-black">
                    Most Popular
                  </span>
                )}
              </div>

              <div className="mt-8 flex items-end gap-2">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="pb-1 text-gray-500 dark:text-gray-400">
                  {plan.period}
                </span>
              </div>

              <ul className="mt-8 space-y-3 text-sm text-gray-700 dark:text-gray-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 text-black dark:text-white">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {plan.name === "Free" ? (
                userPlan === "FREE" ? (
                  <PricingActionButton type="disabled" label="Current Plan" />
                ) : (
                  <PricingActionButton
                    type="link"
                    href={plan.buttonHref}
                    label="Start Free"
                  />
                )
              ) : userPlan === plan.name.toUpperCase() ? (
                <PricingActionButton type="disabled" label="Current Plan" />
              ) : (
                <PricingActionButton
                  type="checkout"
                  plan={plan.name === "Pro" ? "PRO" : "TEAM"}
                  label={
                    userPlan === "PRO" && plan.name === "Team"
                      ? "Upgrade to Team"
                      : plan.buttonText
                  }
                  highlighted={plan.highlighted}
                />
              )}
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl text-center text-sm text-gray-500 dark:text-gray-400">
          No credit card required for the free plan. Upgrade anytime.
        </div>
      </div>
    </main>
  );
}
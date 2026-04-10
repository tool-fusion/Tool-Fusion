import Link from "next/link";
import { redirect } from "next/navigation";
import ToolLayout from "../../components/tool-ui/ToolLayout";
import ToolStatCard from "../../components/tool-ui/ToolStatCard";
import ManageSubscriptionButton from "../../components/ManageSubscriptionButton";
import { getCurrentUserFromCookie } from "../../lib/auth";
import UsageStatusCard from "../../components/UsageStatusCard";

type Props = {
  searchParams: Promise<{
    checkout?: string;
  }>;
};

function formatPlan(plan: string) {
  if (plan === "PRO") return "Pro";
  if (plan === "TEAM") return "Team";
  return "Free";
}

function formatStatus(status: string | null | undefined) {
  if (!status) return "No active subscription";
  if (status === "active") return "Active";
  if (status === "canceled") return "Canceled";
  if (status === "past_due") return "Past due";
  return status;
}

export default async function DashboardPage({ searchParams }: Props) {
  const user = await getCurrentUserFromCookie();

  if (!user) {
    redirect("/login");
  }

  const params = await searchParams;
  const checkoutSuccess = params.checkout === "success";

  return (
    <ToolLayout
      title="Dashboard"
      description="Manage your ToolFusion account and subscription."
    >
      <div className="space-y-6">
        {checkoutSuccess && (
          <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            Your subscription was updated successfully.
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <ToolStatCard
            label="Name"
            value={`${user.firstName} ${user.lastName}`}
          />
          <ToolStatCard label="Email" value={user.email} />
          <ToolStatCard
            label="Email Verified"
            value={user.emailVerified ? "Yes" : "No"}
          />
          <ToolStatCard
            label="Current Plan"
            value={formatPlan(user.plan)}
          />
          <ToolStatCard
            label="Subscription Status"
            value={formatStatus(user.subscriptionStatus)}
          />
        </div>

        <UsageStatusCard />
        
        <div className="flex flex-wrap gap-3">
          {user.plan === "FREE" ? (
            <Link
              href="/pricing"
              className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Upgrade Plan
            </Link>
          ) : (
            <ManageSubscriptionButton />
          )}
        </div>
      </div>
    </ToolLayout>
  );
}
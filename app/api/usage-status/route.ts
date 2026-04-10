import { NextResponse } from "next/server";
import { getCurrentUserFromCookie } from "../../../lib/auth";
import { getDailyUsageStatus } from "../../../lib/usage-limits";
import type { PlanName } from "../../../lib/plans";

export async function GET() {
  try {
    const user = await getCurrentUserFromCookie();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userPlan = user.plan as PlanName;
    const status = await getDailyUsageStatus(user.id, userPlan);

    return NextResponse.json({
      plan: userPlan,
      ...status,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to get usage status",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
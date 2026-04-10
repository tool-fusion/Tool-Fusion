import { NextResponse } from "next/server";
import { getCurrentUserFromCookie } from "../../../lib/auth";
import { getDailyUsageStatus, incrementDailyUsage } from "../../../lib/usage-limits";
import type { PlanName } from "../../../lib/plans";

export async function POST(req: Request) {
  try {
    const user = await getCurrentUserFromCookie();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { mode } = await req.json();
    const userPlan = user.plan as PlanName;

    if (mode === "check") {
      const status = await getDailyUsageStatus(user.id, userPlan);
      return NextResponse.json(status);
    }

    if (mode === "increment") {
      const status = await getDailyUsageStatus(user.id, userPlan);

      if (!status.allowed) {
        return NextResponse.json(
          {
            error: "Daily limit reached",
            count: status.count,
            limit: status.limit,
            remaining: status.remaining,
          },
          { status: 403 }
        );
      }

      await incrementDailyUsage(user.id, userPlan);

      const updated = await getDailyUsageStatus(user.id, userPlan);

      return NextResponse.json({
        success: true,
        ...updated,
      });
    }

    return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to process usage",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
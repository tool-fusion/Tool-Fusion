import { NextResponse } from "next/server";
import { getCurrentUserFromCookie } from "./auth";
import { canUseTool, getRequiredPlan } from "./tool-access";
import type { PlanName } from "./plans";

export async function requireToolAccess(toolSlug: string) {
  const user = await getCurrentUserFromCookie();
  const userPlan = (user?.plan || "FREE") as PlanName;
  const requiredPlan = getRequiredPlan(toolSlug);

  if (!canUseTool(toolSlug, userPlan)) {
    return {
      ok: false as const,
      response: NextResponse.json(
        {
          error: "Upgrade required",
          requiredPlan,
          currentPlan: userPlan,
          toolSlug,
        },
        { status: 403 }
      ),
    };
  }

  return {
    ok: true as const,
    user,
    userPlan,
    requiredPlan,
  };
}
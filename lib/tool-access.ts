import { TOOLS_ACCESS, hasToolAccess, PlanName } from "./plans";

export function canUseTool(toolSlug: string, userPlan: PlanName) {
  const requiredPlan = TOOLS_ACCESS[toolSlug] || "FREE";
  return hasToolAccess(userPlan, requiredPlan);
}

export function getRequiredPlan(toolSlug: string): PlanName {
  return TOOLS_ACCESS[toolSlug] || "FREE";
}
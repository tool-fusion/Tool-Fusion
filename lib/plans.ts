export type PlanName = "FREE" | "PRO" | "TEAM";

export const PLAN_RANK: Record<PlanName, number> = {
  FREE: 0,
  PRO: 1,
  TEAM: 2,
};

export const TOOLS_ACCESS: Record<string, PlanName> = {
  "word-counter": "FREE",
  "character-counter": "FREE",
  "password-generator": "FREE",
  "json-formatter": "FREE",
  "text-case": "FREE",
  "text-cleaner": "FREE",
  "slug-generator": "FREE",
  "url-encoder-decoder": "FREE",
  "uuid-generator": "FREE",
  "timestamp-converter": "FREE",

  "advanced-password-generator": "PRO",
  "base64-tool": "PRO",
  "data-converter": "PRO",
  "number-list-generator": "PRO",
  "random-number-generator": "PRO",
  "qr-generator": "PRO",

  "markdown-preview": "TEAM",
  "text-diff-checker": "TEAM",
};

export function hasToolAccess(userPlan: PlanName, requiredPlan: PlanName) {
  return PLAN_RANK[userPlan] >= PLAN_RANK[requiredPlan];
}
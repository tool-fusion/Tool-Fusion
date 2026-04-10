import { prisma } from "./prisma";
import type { PlanName } from "./plans";

const DAILY_LIMITS: Record<PlanName, number | null> = {
  FREE: 5,
  PRO: 200,
  TEAM: null,
};

function getTodayKey() {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function getDailyUsageStatus(userId: string, userPlan: PlanName) {
  const limit = DAILY_LIMITS[userPlan];

  if (limit === null) {
    return {
      allowed: true,
      count: 0,
      limit: null as number | null,
      remaining: null as number | null,
    };
  }

  const dateKey = getTodayKey();

  const usage = await prisma.dailyUsage.findUnique({
    where: {
      userId_dateKey: {
        userId,
        dateKey,
      },
    },
  });

  const count = usage?.count || 0;
  const remaining = Math.max(limit - count, 0);

  return {
    allowed: count < limit,
    count,
    limit,
    remaining,
  };
}

export async function incrementDailyUsage(userId: string, userPlan: PlanName) {
  const limit = DAILY_LIMITS[userPlan];

  if (limit === null) return;

  const dateKey = getTodayKey();

  await prisma.dailyUsage.upsert({
    where: {
      userId_dateKey: {
        userId,
        dateKey,
      },
    },
    update: {
      count: {
        increment: 1,
      },
    },
    create: {
      userId,
      dateKey,
      count: 1,
    },
  });
}
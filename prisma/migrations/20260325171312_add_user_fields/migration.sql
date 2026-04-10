/*
  Warnings:

  - You are about to drop the column `agreeTerms` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `newsletter` on the `User` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "emailVerificationToken" TEXT,
    "emailVerificationExpires" DATETIME,
    "resetPasswordToken" TEXT,
    "resetPasswordExpires" DATETIME,
    "acceptedTerms" BOOLEAN NOT NULL DEFAULT false,
    "agreePrivacy" BOOLEAN NOT NULL DEFAULT false,
    "wantsnewsletter" BOOLEAN NOT NULL DEFAULT false,
    "plan" TEXT NOT NULL DEFAULT 'FREE',
    "subscriptionStatus" TEXT,
    "stripeCustomerId" TEXT,
    "stripeSubscriptionId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_User" ("agreePrivacy", "createdAt", "email", "emailVerificationExpires", "emailVerificationToken", "emailVerified", "firstName", "id", "lastName", "passwordHash", "plan", "resetPasswordExpires", "resetPasswordToken", "stripeCustomerId", "stripeSubscriptionId", "subscriptionStatus", "updatedAt") SELECT "agreePrivacy", "createdAt", "email", "emailVerificationExpires", "emailVerificationToken", "emailVerified", "firstName", "id", "lastName", "passwordHash", "plan", "resetPasswordExpires", "resetPasswordToken", "stripeCustomerId", "stripeSubscriptionId", "subscriptionStatus", "updatedAt" FROM "User";
DROP TABLE "User";
ALTER TABLE "new_User" RENAME TO "User";
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

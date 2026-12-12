-- CreateTable
CREATE TABLE "ContactShare" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fromUserId" TEXT NOT NULL,
    "toUserId" TEXT NOT NULL,
    "contact" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ContactShare_fromUserId_fkey" FOREIGN KEY ("fromUserId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ContactShare_toUserId_fkey" FOREIGN KEY ("toUserId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ConnectionOutcome" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "outcome" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ConnectionOutcome_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Profile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "age" INTEGER NOT NULL,
    "city" TEXT NOT NULL,
    "denomination" TEXT NOT NULL,
    "churchFrequency" TEXT NOT NULL,
    "community" TEXT,
    "promptQuestion" TEXT NOT NULL,
    "promptAnswer" TEXT NOT NULL,
    "photoUrl" TEXT,
    "selfieUrl" TEXT,
    "faceMatchDistance" REAL,
    "verificationStatus" TEXT NOT NULL DEFAULT 'PENDING',
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "pausedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Profile" ("age", "churchFrequency", "city", "community", "createdAt", "denomination", "faceMatchDistance", "id", "name", "photoUrl", "promptAnswer", "promptQuestion", "selfieUrl", "userId", "verificationStatus") SELECT "age", "churchFrequency", "city", "community", "createdAt", "denomination", "faceMatchDistance", "id", "name", "photoUrl", "promptAnswer", "promptQuestion", "selfieUrl", "userId", "verificationStatus" FROM "Profile";
DROP TABLE "Profile";
ALTER TABLE "new_Profile" RENAME TO "Profile";
CREATE UNIQUE INDEX "Profile_userId_key" ON "Profile"("userId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "ContactShare_fromUserId_toUserId_key" ON "ContactShare"("fromUserId", "toUserId");

-- CreateIndex
CREATE INDEX "ConnectionOutcome_userId_createdAt_idx" ON "ConnectionOutcome"("userId", "createdAt");

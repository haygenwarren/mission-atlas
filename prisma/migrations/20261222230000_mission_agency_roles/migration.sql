-- Agency roles, step one of two: a link table with a role and a position,
-- beside Prisma's hidden "_AgencyToMission" table. The old table stays until
-- this version is live, so the version still serving keeps working while
-- this one builds. A later migration drops it.

-- CreateTable
CREATE TABLE "MissionAgency" (
    "missionId" INTEGER NOT NULL,
    "agencyId" INTEGER NOT NULL,
    "role" TEXT,
    "position" INTEGER NOT NULL,

    CONSTRAINT "MissionAgency_pkey" PRIMARY KEY ("missionId","agencyId")
);

-- CreateIndex
CREATE INDEX "MissionAgency_agencyId_idx" ON "MissionAgency"("agencyId");

-- AddForeignKey
ALTER TABLE "MissionAgency" ADD CONSTRAINT "MissionAgency_missionId_fkey" FOREIGN KEY ("missionId") REFERENCES "Mission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MissionAgency" ADD CONSTRAINT "MissionAgency_agencyId_fkey" FOREIGN KEY ("agencyId") REFERENCES "Agency"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Copy the existing links, in the order the site shows them today (by agency
-- id), so every mission keeps its agencies even before the seed runs. In the
-- hidden table, "A" is the agency and "B" the mission.
INSERT INTO "MissionAgency" ("missionId", "agencyId", "position")
SELECT "B", "A", (ROW_NUMBER() OVER (PARTITION BY "B" ORDER BY "A") - 1)::INTEGER
FROM "_AgencyToMission";

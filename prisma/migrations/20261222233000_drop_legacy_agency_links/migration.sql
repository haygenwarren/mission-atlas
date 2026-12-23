-- Agency roles, step two of two: drop Prisma's hidden "_AgencyToMission"
-- table. Since step one, every mission's agencies live in "MissionAgency",
-- and the version now live no longer reads the old table.

-- DropForeignKey
ALTER TABLE "_AgencyToMission" DROP CONSTRAINT "_AgencyToMission_A_fkey";

-- DropForeignKey
ALTER TABLE "_AgencyToMission" DROP CONSTRAINT "_AgencyToMission_B_fkey";

-- DropTable
DROP TABLE "_AgencyToMission";

import type { Metadata } from "next";
import { Suspense } from "react";
import Dashboard from "@/components/data/dashboard";
import { missionFacts } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Data",
  description:
    "Explore launch dates, destinations, operating agencies, and spacecraft launch masses for the missions in the archive.",
};

// The facts are gathered here, and the dashboard filters and charts them in
// the browser. It reads its filters from the address, which a page built
// ahead of time cannot know, so it waits behind Suspense until the browser
// has them.
export default async function DataPage() {
  const rows = await prisma.mission.findMany({
    select: {
      slug: true,
      name: true,
      status: true,
      discipline: true,
      launchDate: true,
      agencies: {
        select: { agency: { select: { abbreviation: true, name: true } } },
        orderBy: { position: "asc" },
      },
      destinations: {
        select: { slug: true, name: true, kind: true },
        orderBy: { id: "asc" },
      },
      spacecraft: { select: { launchMassKg: true }, orderBy: { id: "asc" } },
    },
    orderBy: { launchDate: "asc" },
  });
  const missions = rows.map(missionFacts);

  return (
    <main>
      <header className="mx-auto max-w-5xl px-6 pt-10 pb-6">
        <h1 className="font-display text-3xl sm:text-4xl">Mission data</h1>
        <p className="mt-3 max-w-3xl text-lg">
          Explore the launch dates, destinations, operating agencies, and launch
          masses of the {missions.length} missions in the archive. The data
          represent only missions included in Mission Atlas. Use the filters or
          select elements within the charts to explore specific subsets of
          missions.
        </p>
      </header>

      <Suspense
        fallback={
          // Tall enough to keep the footer out of view, so it doesn't jump
          // when the charts arrive.
          <p className="mx-auto min-h-[150vh] max-w-5xl px-6 py-16 text-muted">
            Loading the charts…
          </p>
        }
      >
        <Dashboard missions={missions} />
      </Suspense>
    </main>
  );
}

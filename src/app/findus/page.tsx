import type { Metadata } from "next";
import FindUsHero from "@/components/findus/FindUsHero";
import WeeklyMarkets from "@/components/findus/WeeklyMarkets";
import Events from "@/components/findus/Events";
import FindUsClosing from "@/components/findus/FindUsClosing";
import VisitStore from "@/components/VisitStore";

// Events are date-driven, so the page is regenerated periodically: which events
// are "Currently Happening" / "Coming Up" refreshes on its own as dates pass,
// with no manual edit. See the notes in `src/lib/events-config.ts`.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Find Us",
  description:
    "Find Tera Boulanger across Phuket — visit our permanent stores, discover the weekly markets where our fresh bakes appear, and see our upcoming events and pop-ups.",
  alternates: {
    canonical: "/findus",
  },
};

export default function FindUsPage() {
  return (
    <div className="flex min-h-0 flex-col">
      <FindUsHero />
      <VisitStore />
      <WeeklyMarkets />
      <Events />
      <FindUsClosing />
    </div>
  );
}

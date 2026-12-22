import type { Metadata } from "next";
import {
  NEWS_CONFIG,
  bangkokISODate,
  selectActiveCollections,
  selectFeaturedNews,
  selectPublishedNews,
} from "@/lib/news-config";
import { EVENTS_CONFIG, selectActiveEvents } from "@/lib/events-config";
import NewsHero from "@/components/whatsnews/NewsHero";
import FeaturedNews from "@/components/whatsnews/FeaturedNews";
import SeasonalCollections from "@/components/whatsnews/SeasonalCollections";
import LatestNews from "@/components/whatsnews/LatestNews";
import UpcomingEventsPreview from "@/components/whatsnews/UpcomingEventsPreview";
import SocialUpdates from "@/components/whatsnews/SocialUpdates";
import NewsCTA from "@/components/whatsnews/NewsCTA";

/**
 * What's News — new menu items, promotions, seasonal collections, events,
 * stories, collaborations and announcements.
 *
 * All content lives in `src/lib/news-config.ts` and is resolved here on the
 * server: "today" is read once in the Phuket timezone so scheduled items appear
 * on their day, promotions drop out once their end date passes and finished
 * seasonal collections never show as current — with nothing to edit by hand.
 * `revalidate` keeps that decision fresh without a rebuild.
 */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "What's News",
  description:
    "Discover what's happening at Tera Boulanger Phuket — our latest creations, seasonal collections, special offers, events and stories from the bakery.",
  alternates: {
    canonical: "/whatsnews",
  },
};

export default function WhatsNewsPage() {
  const today = bangkokISODate();

  const published = selectPublishedNews(NEWS_CONFIG.news, today);
  const featured = selectFeaturedNews(NEWS_CONFIG.news, today);

  // The featured story is highlighted on its own, so it is not repeated in the
  // feed below.
  const latest = published.filter((item) => item.id !== featured?.id);

  const { active, upcoming } = selectActiveCollections(
    NEWS_CONFIG.collections,
    today,
  );

  // Reuse the existing events data and logic; only the next few appearances are
  // previewed here — the full listing stays on the Find Us page.
  const { current, upcoming: upcomingEvents } = selectActiveEvents(
    EVENTS_CONFIG.events,
    today,
  );
  const events = [...current, ...upcomingEvents].slice(
    0,
    NEWS_CONFIG.events.maxItems,
  );

  return (
    <div className="flex min-h-0 flex-col">
      <NewsHero />
      {featured && <FeaturedNews item={featured} />}
      <SeasonalCollections active={active} upcoming={upcoming} />
      <LatestNews items={latest} />
      <UpcomingEventsPreview events={events} todayISO={today} />
      <SocialUpdates />
      <NewsCTA />
    </div>
  );
}

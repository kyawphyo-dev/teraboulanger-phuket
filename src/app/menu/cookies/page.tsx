import type { Metadata } from "next";
import MenuCategoryPage from "@/components/MenuCategoryPage";
import { COOKIES_PAGE_CONFIG } from "@/lib/menu-category-config";
import { MENU_CONFIG } from "@/lib/menu-config";

export const metadata: Metadata = {
  title: {
    absolute: "Cookies | Tera Boulanger Phuket",
  },
  description:
    "Explore the cookie selection at Tera Boulanger Phuket, including soft cookies, Earl Grey cookies and almond cookies.",
  alternates: {
    canonical: "/menu/cookies",
  },
  openGraph: {
    title: "Cookies | Tera Boulanger Phuket",
    description:
      "Handcrafted cookies and sweet treats at Tera Boulanger Phuket.",
    url: "/menu/cookies",
    images: [
      {
        url: COOKIES_PAGE_CONFIG.hero.image.src,
        alt: COOKIES_PAGE_CONFIG.hero.image.alt,
      },
    ],
  },
};

export default function CookiesPage() {
  const cookies = MENU_CONFIG.items.filter(
    (item) => item.category === COOKIES_PAGE_CONFIG.category,
  );

  return <MenuCategoryPage config={COOKIES_PAGE_CONFIG} items={cookies} />;
}

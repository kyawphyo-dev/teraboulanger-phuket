import type { Metadata } from "next";
import MenuCategoryPage from "@/components/MenuCategoryPage";
import { BREAD_PAGE_CONFIG } from "@/lib/menu-category-config";
import { MENU_CONFIG } from "@/lib/menu-config";

export const metadata: Metadata = {
  title: {
    absolute: "Breads | Tera Boulanger Phuket",
  },
  description:
    "Explore the artisan bread selection at Tera Boulanger Phuket, including brioche and sourdough, baked fresh every morning.",
  alternates: {
    canonical: "/menu/bread",
  },
  openGraph: {
    title: "Breads | Tera Boulanger Phuket",
    description:
      "Brioche, sourdough and more, baked fresh every morning at Tera Boulanger Phuket.",
    url: "/menu/bread",
    images: [
      {
        url: BREAD_PAGE_CONFIG.hero.image.src,
        alt: BREAD_PAGE_CONFIG.hero.image.alt,
      },
    ],
  },
};

export default function BreadPage() {
  const breads = MENU_CONFIG.items.filter(
    (item) => item.category === BREAD_PAGE_CONFIG.category,
  );

  return <MenuCategoryPage config={BREAD_PAGE_CONFIG} items={breads} />;
}

import type { MenuCategory } from "@/lib/menu-config";

export type MenuCategoryPageConfig = {
  category: Exclude<MenuCategory, "All">;
  hero: {
    title: string;
    subtitle: string;
    image: {
      src: string;
      alt: string;
    };
  };
  introduction: {
    label: string;
    heading: string;
    description: string;
  };
  promotion: {
    heading: string;
    description: string;
    image: {
      src: string;
      alt: string;
    };
  };
};

/** Single placeholder image for all menu visuals (owner will supply official images). */
const PLACEHOLDER_IMAGE = "/images/menu/croissant-classic.jpg";

export const CROISSANTS_PAGE_CONFIG: MenuCategoryPageConfig = {
  category: "Croissant",
  hero: {
    title: "Croissants",
    subtitle: "Buttery layers, golden crust.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "Freshly baked croissants arranged along a bakery counter",
    },
  },
  introduction: {
    label: "OUR CROISSANTS",
    heading: "A Classic French Delight",
    description: "Flaky layers, rich butter, made with care.",
  },
  promotion: {
    heading: "Perfect with Coffee",
    description: "Enjoy our croissants with a cup of coffee.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "A croissant served beside a cup of coffee",
    },
  },
};

export const PASTRIES_PAGE_CONFIG: MenuCategoryPageConfig = {
  category: "Pastry",
  hero: {
    title: "Pastries",
    subtitle: "Delicate layers, delightful moments.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "A tray of freshly baked fruit-topped Danish pastries",
    },
  },
  introduction: {
    label: "OUR PASTRIES",
    heading: "Sweet Moments",
    description: "A delightful selection of French pastries.",
  },
  promotion: {
    heading: "A Little Moment of Sweetness",
    description: "Discover our delightful selection of freshly baked pastries.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "Golden raisin Danish pastries on a light linen surface",
    },
  },
};

export const BEVERAGES_PAGE_CONFIG: MenuCategoryPageConfig = {
  category: "Beverage",
  hero: {
    title: "Beverages",
    subtitle: "The perfect companion to every moment.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "Iced coffee and a latte on a warm wooden cafe table",
    },
  },
  introduction: {
    label: "OUR BEVERAGES",
    heading: "Perfect Pair",
    description: "Coffee, tea and more, to complete your experience.",
  },
  promotion: {
    heading: "Your Perfect Coffee Moment",
    description:
      "Discover the perfect drink to accompany your favorite treats.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "Freshly prepared latte with delicate latte art",
    },
  },
};

export const BREAD_PAGE_CONFIG: MenuCategoryPageConfig = {
  category: "Bread",
  hero: {
    title: "Breads",
    subtitle: "Artisan loaves, baked fresh every morning.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "Freshly baked artisan breads",
    },
  },
  introduction: {
    label: "OUR BREADS",
    heading: "Daily Baked",
    description:
      "Brioche, sourdough and more — baked fresh every morning with care.",
  },
  promotion: {
    heading: "Fresh From the Oven",
    description:
      "Enjoy our artisan breads warm, straight from the oven.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "Freshly baked breads on a bakery counter",
    },
  },
};

export const COOKIES_PAGE_CONFIG: MenuCategoryPageConfig = {
  category: "Cookies",
  hero: {
    title: "Cookies",
    subtitle: "Handcrafted sweet bites for every craving.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "Freshly baked cookies",
    },
  },
  introduction: {
    label: "OUR COOKIES",
    heading: "Sweet Bites",
    description:
      "Soft cookies, Earl Grey, almond and more — perfect with a cup of coffee.",
  },
  promotion: {
    heading: "Pair With Coffee",
    description:
      "Our cookies are the perfect companion to your favorite drink.",
    image: {
      src: PLACEHOLDER_IMAGE,
      alt: "Cookies served with coffee",
    },
  },
};

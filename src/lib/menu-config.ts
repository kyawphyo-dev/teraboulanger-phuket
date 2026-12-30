/**
 * Menu configuration for Tera Boulanger Phuket.
 *
 * Product names and prices are taken from the official menu list provided by
 * the owner (Daily Update Croissants, 25.12.2026). Descriptions are not
 * included in the source list and are intentionally left empty — do not invent
 * them.
 *
 * All product cards use a single temporary placeholder image
 * (`/images/menu/croissant-classic.jpg`). The owner will provide the official
 * product photography later — swap `PLACEHOLDER_IMAGE` for each product's
 * official image when available.
 */

export type MenuCategory =
  | "All"
  | "Croissant"
  | "Pastry"
  | "Bread"
  | "Cookies"
  | "Beverage";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: {
    src: string;
    alt: string;
  };
  category: MenuCategory;
};

export type MenuSectionConfig = {
  id: MenuCategory;
  label: string;
  heading: string;
  description: string;
  viewAllLabel: string;
};

/** Single placeholder image for all products (owner will supply official images). */
const PLACEHOLDER_IMAGE = "/images/menu/croissant-classic.jpg";

const MENU_ITEMS: MenuItem[] = [
  // ——— Croissants ———
  {
    id: "aop-croissant-pur-beurre",
    name: "A.O.P. Croissant Pur Beurre",
    description: "",
    price: "100.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "A.O.P. Croissant Pur Beurre" },
    category: "Croissant",
  },
  {
    id: "almond-croissant",
    name: "Almond Croissant",
    description: "",
    price: "140.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Almond Croissant" },
    category: "Croissant",
  },
  {
    id: "strawberry-croissant",
    name: "Strawberry Croissant",
    description: "",
    price: "180.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Strawberry Croissant" },
    category: "Croissant",
  },
  {
    id: "lemon-meringue-croissant",
    name: "Lemon Meringue Croissant",
    description: "",
    price: "140.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Lemon Meringue Croissant" },
    category: "Croissant",
  },
  {
    id: "triple-chocolate-croissant",
    name: "Triple Chocolate Croissant",
    description: "",
    price: "180.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Triple Chocolate Croissant" },
    category: "Croissant",
  },
  {
    id: "bun-banoffee-croissant",
    name: "Bun Banoffee Croissant",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Bun Banoffee Croissant" },
    category: "Croissant",
  },
  {
    id: "bun-nutella-hazelnut-croissant",
    name: "Bun Nutella & Hazelnut Croissant",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Bun Nutella & Hazelnut Croissant" },
    category: "Croissant",
  },
  {
    id: "bun-pistachio-croissant",
    name: "Bun Pistachio Croissant",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Bun Pistachio Croissant" },
    category: "Croissant",
  },
  {
    id: "bun-strawberry-cream-cheese",
    name: "Bun Strawberry Cream Cheese",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Bun Strawberry Cream Cheese" },
    category: "Croissant",
  },
  {
    id: "bun-chocolate-brownie",
    name: "Bun Chocolate Brownie",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Bun Chocolate Brownie" },
    category: "Croissant",
  },
  {
    id: "bun-biscoff-croissant",
    name: "Bun Biscoff Croissant",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Bun Biscoff Croissant" },
    category: "Croissant",
  },
  {
    id: "flat-chocolate-pistachio-croissant",
    name: "Flat Chocolate & Pistachio Croissant",
    description: "",
    price: "200.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Flat Chocolate & Pistachio Croissant" },
    category: "Croissant",
  },
  {
    id: "flat-chocolate-croissant",
    name: "Flat Chocolate Croissant",
    description: "",
    price: "180.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Flat Chocolate Croissant" },
    category: "Croissant",
  },
  {
    id: "pain-au-chocolat",
    name: "Pain Au Chocolat",
    description: "",
    price: "140.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Pain Au Chocolat" },
    category: "Croissant",
  },
  {
    id: "caramelised-croffle",
    name: "Caramelised Croffle",
    description: "",
    price: "95.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Caramelised Croffle" },
    category: "Croissant",
  },
  {
    id: "crispy-croissant-chips",
    name: "Crispy Croissant Chips",
    description: "",
    price: "260.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Crispy Croissant Chips" },
    category: "Croissant",
  },
  // (former Cake category merged into Croissants
  {
    id: "black-forest-cube",
    name: "Black Forest Cube",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Black Forest Cube" },
    category: "Croissant",
  },
  {
    id: "pistachio-cream-cube",
    name: "Pistachio Cream Cube",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Pistachio Cream Cube" },
    category: "Croissant",
  },

  // ——— Pastries ———
  {
    id: "doughnut-creme-brulee",
    name: "Doughnut Crème Brulee",
    description: "",
    price: "140.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Doughnut Crème Brulee" },
    category: "Pastry",
  },
  {
    id: "doughnut-banana-nutella",
    name: "Doughnut Banana Nutella",
    description: "",
    price: "160.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Doughnut Banana Nutella" },
    category: "Pastry",
  },
  {
    id: "doughnut-pbj",
    name: "Doughnut Pbj (Peanut Butter & Jam)",
    description: "",
    price: "150.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Doughnut Pbj (Peanut Butter & Jam)" },
    category: "Pastry",
  },
  {
    id: "doughnut-pistachio-cream",
    name: "Doughnut Pistachio Cream",
    description: "",
    price: "210.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Doughnut Pistachio Cream" },
    category: "Pastry",
  },
  {
    id: "egg-tart",
    name: "Egg Tart",
    description: "",
    price: "150.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Egg Tart" },
    category: "Pastry",
  },
  {
    id: "caramel-pecan-tart",
    name: "Caramel Pecan Tart",
    description: "",
    price: "115.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Caramel Pecan Tart" },
    category: "Pastry",
  },
  {
    id: "pistachio-praline-tart",
    name: "Pistachio Praline Tart",
    description: "",
    price: "220.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Pistachio Praline Tart" },
    category: "Pastry",
  },
  {
    id: "danish-apple-tatin",
    name: "Danish Apple Tatin",
    description: "",
    price: "150.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Danish Apple Tatin" },
    category: "Pastry",
  },
  {
    id: "danish-strawberry",
    name: "Danish Strawberry",
    description: "",
    price: "145.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Danish Strawberry" },
    category: "Pastry",
  },
  {
    id: "danish-phuket-pineapple",
    name: "Danish Phuket Pineapple",
    description: "",
    price: "95.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Danish Phuket Pineapple" },
    category: "Pastry",
  },
  {
    id: "cruffin-caramel-macadamia",
    name: "Cruffin Caramel Macadamia",
    description: "",
    price: "160.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Cruffin Caramel Macadamia" },
    category: "Pastry",
  },
  {
    id: "cruffin-cinnamon-sugar",
    name: "Cruffin Cinnamon Sugar",
    description: "",
    price: "95.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Cruffin Cinnamon Sugar" },
    category: "Pastry",
  },
  {
    id: "cruffin-pistachio-strawberry",
    name: "Cruffin Pistachio & Strawberry",
    description: "",
    price: "190.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Cruffin Pistachio & Strawberry" },
    category: "Pastry",
  },
  {
    id: "twist-bacon-cheese",
    name: "Twist Bacon & Cheese",
    description: "",
    price: "115.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Twist Bacon & Cheese" },
    category: "Pastry",
  },
  {
    id: "twist-double-cheese",
    name: "Twist Double Cheese",
    description: "",
    price: "100.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Twist Double Cheese" },
    category: "Pastry",
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    description: "",
    price: "105.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Cinnamon Roll" },
    category: "Pastry",
  },
  {
    id: "sausage-cheese-roll",
    name: "Sausage & Cheese Roll",
    description: "",
    price: "145.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Sausage & Cheese Roll" },
    category: "Pastry",
  },
  {
    id: "shio-pan-strawberry",
    name: "Shio Pan Strawberry",
    description: "",
    price: "160.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Shio Pan Strawberry" },
    category: "Pastry",
  },
  {
    id: "shio-pan-garlic-cream-cheese",
    name: "Shio Pan Garlic Cream Cheese",
    description: "",
    price: "160.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Shio Pan Garlic Cream Cheese" },
    category: "Pastry",
  },
  {
    id: "shio-pan-butter",
    name: "Shio Pan Butter",
    description: "",
    price: "90.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Shio Pan Butter" },
    category: "Pastry",
  },
  {
    id: "shio-pan-charcoal-matcha",
    name: "Shio Pan Charcoal Matcha",
    description: "",
    price: "160.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Shio Pan Charcoal Matcha" },
    category: "Pastry",
  },
  {
    id: "new-york-roll-biscoff",
    name: "New York Roll Biscoff",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "New York Roll Biscoff" },
    category: "Pastry",
  },
  {
    id: "new-york-roll-caramel-macadamia",
    name: "New York Roll Caramel Macadamia",
    description: "",
    price: "210.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "New York Roll Caramel Macadamia" },
    category: "Pastry",
  },
  {
    id: "new-york-roll-chocolate",
    name: "New York Roll Chocolate",
    description: "",
    price: "210.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "New York Roll Chocolate" },
    category: "Pastry",
  },
  {
    id: "new-york-roll-pistachio",
    name: "New York Roll Pistachio",
    description: "",
    price: "240.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "New York Roll Pistachio" },
    category: "Pastry",
  },
  {
    id: "vanilla-canele",
    name: "Vanilla Canele",
    description: "",
    price: "85.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Vanilla Canele" },
    category: "Pastry",
  },
  {
    id: "vanilla-cream-horn",
    name: "Vanilla Cream Horn",
    description: "",
    price: "120.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Vanilla Cream Horn" },
    category: "Pastry",
  },
  {
    id: "tao-sor-pain-suisse",
    name: "Tao Sor Pain Suisse",
    description: "",
    price: "180.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Tao Sor Pain Suisse" },
    category: "Pastry",
  },
  {
    id: "banana-choc-pain-suisse",
    name: "Banana Choc Pain Suisse",
    description: "",
    price: "150.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Banana Choc Pain Suisse" },
    category: "Pastry",
  },
  {
    id: "caramel-bites",
    name: "Caramel Bites",
    description: "",
    price: "260.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Caramel Bites" },
    category: "Pastry",
  },
  {
    id: "brownie-macadamia",
    name: "Brownie Macadamia",
    description: "",
    price: "115.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Brownie Macadamia" },
    category: "Pastry",
  },

  // ——— Breads ———
  {
    id: "brioche-loaf-225g",
    name: "Brioche Loaf (225G)",
    description: "",
    price: "180.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Brioche Loaf (225G)" },
    category: "Bread",
  },
  {
    id: "brioche-loaf-450g",
    name: "Brioche Loaf (450G)",
    description: "",
    price: "340.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Brioche Loaf (450G)" },
    category: "Bread",
  },
  {
    id: "sourdough-batard-400g",
    name: "Sourdough Batard (400G)",
    description: "",
    price: "180.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Sourdough Batard (400G)" },
    category: "Bread",
  },
  {
    id: "sourdough-batard-800g",
    name: "Sourdough Batard (800G)",
    description: "",
    price: "250.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Sourdough Batard (800G)" },
    category: "Bread",
  },
  {
    id: "sourdough-focaccia",
    name: "Sourdough Focaccia",
    description: "",
    price: "150.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Sourdough Focaccia" },
    category: "Bread",
  },

  // ——— Cookies ———
  {
    id: "soft-cookie-chocolate-chip",
    name: "Soft Cookie Chocolate Chip",
    description: "",
    price: "105.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Soft Cookie Chocolate Chip" },
    category: "Cookies",
  },
  {
    id: "soft-cookie-marshmallow-chocolate",
    name: "Soft Cookie Marshmallow Chocolate",
    description: "",
    price: "120.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Soft Cookie Marshmallow Chocolate" },
    category: "Cookies",
  },
  {
    id: "soft-cookie-biscoff",
    name: "Soft Cookie Biscoff",
    description: "",
    price: "120.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Soft Cookie Biscoff" },
    category: "Cookies",
  },
  {
    id: "soft-cookie-matcha",
    name: "Soft Cookie Matcha",
    description: "",
    price: "120.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Soft Cookie Matcha" },
    category: "Cookies",
  },
  {
    id: "soft-cookie-red-velvet",
    name: "Soft Cookie Red Velvet",
    description: "",
    price: "120.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Soft Cookie Red Velvet" },
    category: "Cookies",
  },
  {
    id: "earl-grey-cookies",
    name: "Earl Grey Cookies",
    description: "",
    price: "220.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Earl Grey Cookies" },
    category: "Cookies",
  },
  {
    id: "almond-cookies",
    name: "Almond Cookies",
    description: "",
    price: "220.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Almond Cookies" },
    category: "Cookies",
  },
  {
    id: "nutella",
    name: "Nutella",
    description: "",
    price: "25.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Nutella" },
    category: "Cookies",
  },

  // ——— Beverages ———
  {
    id: "latte",
    name: "Latte",
    description: "Smooth espresso with steamed milk.",
    price: "120.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Latte" },
    category: "Beverage",
  },
  {
    id: "iced-americano",
    name: "Iced Americano",
    description: "Refreshing chilled espresso with water.",
    price: "100.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Iced Americano" },
    category: "Beverage",
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    description: "Premium matcha with creamy milk.",
    price: "170.-",
    image: { src: PLACEHOLDER_IMAGE, alt: "Matcha Latte" },
    category: "Beverage",
  },
];

export const MENU_SECTIONS: MenuSectionConfig[] = [
  {
    id: "Croissant",
    label: "CROISSANTS",
    heading: "Buttery Perfection",
    description: "Flaky layers, golden crust, made with care.",
    viewAllLabel: "View All Croissants",
  },
  {
    id: "Pastry",
    label: "PASTRIES",
    heading: "Sweet Moments",
    description: "A delightful selection of French pastries.",
    viewAllLabel: "View All Pastries",
  },
  {
    id: "Bread",
    label: "BREADS",
    heading: "Daily Baked",
    description: "Artisan breads, baked fresh every morning.",
    viewAllLabel: "View All Breads",
  },
  {
    id: "Cookies",
    label: "COOKIES",
    heading: "Sweet Bites",
    description: "Handcrafted cookies and sweet treats.",
    viewAllLabel: "View All Cookies",
  },
  {
    id: "Beverage",
    label: "BEVERAGES",
    heading: "Perfect Pair",
    description: "Coffee, tea and more, to complete your experience.",
    viewAllLabel: "View All Beverages",
  },
];

export const MENU_CONFIG = {
  hero: {
    heading: "Our Menu",
    subtitle: "A taste of Paris, in Phuket.",
    image: "/images/menu/hero/menu_hero.jpg",
  },
  categories: [
    "All",
    "Croissant",
    "Pastry",
    "Bread",
    "Cookies",
    "Beverage",
  ] as MenuCategory[],
  items: MENU_ITEMS,
  sections: MENU_SECTIONS,
};

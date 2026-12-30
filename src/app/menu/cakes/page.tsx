import { redirect } from "next/navigation";

/**
 * The Cake category has been merged into Croissants.
 * This route redirects to the Croissants category page so any existing
 * bookmarks or links continue to work and visitors see the former cake
 * products under Croissants.
 */
export default function CakesPage() {
  redirect("/menu/croissants");
}

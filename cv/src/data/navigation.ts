/**
 * Single source of truth for navigation. Home sections are anchors on "/";
 * pages are routes. Add an entry here when a route ships.
 */
export interface NavEntry {
  name: string;
  href: string;
}

/** Top-level pages, shown on every subpage and in the command menu. */
export const PAGE_LINKS: NavEntry[] = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Open source", href: "/open-source" },
  { name: "Research", href: "/research" },
  { name: "Writing", href: "/blog" },
];

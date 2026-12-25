"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  BookOpenIcon,
  FlaskConicalIcon,
  GitPullRequestIcon,
  HomeIcon,
  type LucideIcon,
} from "lucide-react";
import { PAGE_LINKS } from "@/data/navigation";
import { cn } from "@/lib/utils";

const ICONS: Record<string, LucideIcon> = {
  "/": HomeIcon,
  "/open-source": GitPullRequestIcon,
  "/research": FlaskConicalIcon,
  "/blog": BookOpenIcon,
};

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Bottom pill navigation for every page except the home page. */
export function SiteNav() {
  const pathname = usePathname();

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 print:hidden"
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-auto max-w-full rounded-full border border-gray-200 bg-white/90 shadow-lg backdrop-blur-md"
      >
        <nav aria-label="Site" className="flex items-center gap-0.5 p-1.5 md:gap-1">
          {PAGE_LINKS.map((item) => {
            const Icon = ICONS[item.href] ?? HomeIcon;
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.name}
                aria-current={active ? "page" : undefined}
                title={item.name}
                className={cn(
                  "flex h-10 min-w-10 shrink-0 items-center justify-center gap-2 rounded-full px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-gray-100 hover:text-foreground md:px-3.5",
                  active && "bg-gray-100 text-foreground",
                )}
              >
                <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                <span className="hidden md:inline">{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </motion.div>
    </div>
  );
}

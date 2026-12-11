"use client";

/**
 * Phone and tablet tab bar (below lg): the five places, nothing hidden behind "More". Each place's own pages are in the strip at the
 * top of its screens (components/layout/app-rail.tsx, SectionStrip). Calm: the active tab is ink with its name; the rest are icons with names.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SocialDot } from "@/components/friends/social-dot";
import { useInterviewAccess } from "@/components/interview/interview-gate";
import { DESTINATIONS, destinationOf } from "@/lib/nav/destinations";

export function BottomTabBar() {
  const pathname = usePathname() ?? "";
  const interview = useInterviewAccess();
  const cur = destinationOf(pathname);
  const tabs = DESTINATIONS.filter((d) => !d.gated || interview);
  return (
    <nav aria-label="Main" className="tab-bar fixed inset-x-0 bottom-0 z-40 lg:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <ul className="flex items-stretch">
        {tabs.map((d) => {
          const on = cur?.id === d.id;
          return (
            <li key={d.id} className="min-w-0 flex-1">
              <Link href={d.href} aria-current={on ? "page" : undefined} className="tab-bar__item">
                <span className="relative"><d.icon className="h-5 w-5" aria-hidden />{d.id === "clash" ? <SocialDot className="absolute -right-1.5 -top-1" /> : null}</span>
                <span className="truncate">{d.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

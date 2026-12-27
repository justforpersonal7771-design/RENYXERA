"use client";

/**
 * The slim bar on full-screen work screens (study chapters, AI Mentor, AI Tutor): only the logo mark (no wordmark) that goes Home,
 * a Back button, and whatever the screen puts in the middle (the book tabs, or the screen's name). The site navbar is not drawn there.
 */
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/brand/wordmark";
import { MentorSwitch } from "@/components/mentor/mentor-switch";
import { AiSettingsButton } from "@/components/layout/ai-settings";
import { PLACES, ivCurrent } from "@/components/interview/places";
import { useIvDate } from "@/lib/interview/date";
import { useEntitlements } from "@/lib/billing/use-entitlements";
import { openUpgrade } from "@/store/use-upgrade-modal-store";

export function BareLogo() {
  return (
    <Link href="/" aria-label="RENYXERA, home" title="Home" className="brand-chip grid h-9 w-9 shrink-0 place-items-center">
      <BrandMark className="h-9 w-9" />
    </Link>
  );
}

export function BareBack({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} aria-label={`Back to ${label}`} title={`Back to ${label}`} className="bare-back">
      <ArrowLeft className="h-4 w-4" aria-hidden /><span className="hidden sm:inline">{label}</span>
    </Link>
  );
}

/** The bar for the AI desk: logo, the screen's name, the Mentor/Tutor switch and Settings. No Back button: the logo goes Home and the switch moves between the two halves. */
export function AiBar() {
  const p = usePathname() ?? "";
  const tutor = p.startsWith("/ai-tutor");
  const chat = p.startsWith("/ai-mentor/chat");
  const { tier, loading } = useEntitlements();
  return (
    <header className="bare-bar">
      <BareLogo />
      {/* The chat names the open conversation here, and both halves put their history button here (BarSlot). */}
      <div id="bare-slot" className="bare-slot" />
      {!chat && <span className="bare-title">{tutor ? "AI Tutor" : "AI Mentor"}</span>}
      <div className="ml-auto flex items-center gap-2">
        {!loading && tier !== "pro" && <button type="button" onClick={() => openUpgrade(tier === "free" ? "Rank and Topper plans" : "Topper plan")} className="bare-upgrade">{tier === "free" ? "Upgrade" : "Go Topper"}</button>}
        <MentorSwitch active={tutor ? "tutor" : "mentor"} />
        <AiSettingsButton />
      </div>
    </header>
  );
}

/** The bar for the Interview Studio: logo, Home, the seven places as notebook tabs, and the days left. Same place and shape as the Study tabs. */
export function IvBar() {
  const p = usePathname() ?? "";
  const cur = ivCurrent(p);
  const { date, days } = useIvDate();
  return (
    <header className="bare-bar">
      <BareLogo />
      <BareBack href="/" label="Home" />
      <nav role="tablist" aria-label="Interview Studio" className="nb-tabs no-scrollbar min-w-0 flex-1">
        {PLACES.map((r) => (
          <Link key={r.id} href={r.href} role="tab" aria-selected={r.id === cur.id} aria-current={r.id === cur.id ? "page" : undefined} aria-label={r.label} className="nb-tab"><r.icon className="h-4 w-4 shrink-0" aria-hidden /><span>{r.label}</span></Link>
        ))}
      </nav>
      {date && days != null && days >= 0 ? <Link href="/interview#date" className="bare-days" aria-label={`${days} days to your interview`}><b>{days}</b><span>days</span></Link> : <Link href="/interview#date" className="bare-days"><span>Set date</span></Link>}
    </header>
  );
}

"use client";

/**
 * The slim bar on full-screen work screens (study chapters, AI Mentor, AI Tutor): only the logo mark (no wordmark) that goes Home,
 * a Back button, and whatever the screen puts in the middle (the book tabs, or the screen's name). The site navbar is not drawn there.
 */
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/brand/wordmark";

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

/** The bar for the AI desk: logo, Back, and the screen's name. */
export function AiBar() {
  const p = usePathname() ?? "";
  const tutor = p.startsWith("/ai-tutor");
  const chat = p.startsWith("/ai-mentor/chat");
  const back = chat || tutor ? { href: "/ai-mentor", label: "AI desk" } : { href: "/", label: "Home" };
  return (
    <header className="bare-bar">
      <BareLogo />
      <BareBack href={back.href} label={back.label} />
      <span className="bare-title">{tutor ? "AI Tutor" : chat ? "Mentor chat" : "AI Mentor"}</span>
    </header>
  );
}

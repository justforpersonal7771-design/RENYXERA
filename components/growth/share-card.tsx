"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/use-auth-store";
import { usePaperLabel } from "@/lib/branch/use-paper-label";
import { generateAvatarDataUri, useAvatarStyles } from "@/lib/avatar/generate-avatar";
import { isAvatarStyleId } from "@/lib/avatar/dicebear-styles";
import { Download, Share2, UserRound } from "lucide-react";
import { track } from "@/lib/growth/track";

/**
 * Share card with optional personalisation. The default card is the plain brand card. Name, username and student ID
 * are shown only if the student ticks the box for that field; the values come from the profile and are read-only
 * (no free typing, no photo upload). Nothing is sent anywhere. The image is drawn in the browser, then shared as a file (or downloaded).
 */
const BRANCH_SLUGS = [
  { paper: "CS", slug: "gate-cse", short: "CSE" }, { paper: "EC", slug: "gate-ece", short: "ECE" }, { paper: "EE", slug: "gate-ee", short: "EE" },
  { paper: "ME", slug: "gate-me", short: "ME" }, { paper: "CE", slug: "gate-ce", short: "Civil" }, { paper: "DA", slug: "gate-da", short: "DA" },
];

export function ShareCard({ link, text }: { link: string; text: string }) {
  const [open, setOpen] = useState(false);
  const paper = usePaperLabel();
  const mySlug = BRANCH_SLUGS.find((b) => b.paper === paper)?.slug ?? "gate-cse";
  const [on, setOn] = useState({ name: false, username: false, sid: false });
  const [busy, setBusy] = useState(false);
  const [onAvatar, setOnAvatar] = useState(false);
  // Details come only from the student's own profile and are read-only here (owner decision 6 Nov 2026).
  const profile = useAuthStore((st) => st.profile);
  const style = profile && isAvatarStyleId(profile.avatar_style) ? profile.avatar_style : "adventurer";
  const loaded = useAvatarStyles([style]);
  const profileAvatar = profile ? generateAvatarDataUri(style, profile.avatar_seed || profile.id, { size: 256 }) : null;
  const f = {
    name: profile?.display_name ?? "",
    username: profile?.username ?? "",
    sid: profile?.student_id ?? "",
  };
  void loaded;
  // The profile avatar (recomputed once its style has loaded).
  const avatar = profileAvatar;

  const draw = async (): Promise<Blob | null> => {
    const parts = [on.name && f.name.trim(), on.username && f.username.trim() && `@${f.username.trim().replace(/^@/, "")}`, on.sid && f.sid.trim() && `ID ${f.sid.trim()}`].filter(Boolean) as string[];
    const custom = parts.length > 0 || (!!avatar && onAvatar);
    // The card is the student's own branch card; the other branches are shown as small badges.
    const img = new Image();
    img.src = `/og/share/${mySlug}.png`;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = 1200; c.height = 630;
    const g = c.getContext("2d")!;
    g.drawImage(img, 0, 0, 1200, 630);
    const fit = (s: string, max: number) => { let t = s; while (t.length > 1 && g.measureText(t).width > max) t = t.slice(0, -2) + "…"; return t; };
    // The share base has an empty band from y=440 down: sender bar, then one footer band.
    if (custom) {
      // Sender plate: paper box, 2px ink frame, offset ink shadow (the same poster plate as the chips on the card).
      g.fillStyle = "#0e1a14"; g.fillRect(66, 454, 660, 84);
      g.fillStyle = "#fbfaf2"; g.fillRect(60, 448, 660, 84);
      g.strokeStyle = "#0e1a14"; g.lineWidth = 2; g.strokeRect(61, 449, 658, 82);
      let x = 96;
      if (avatar && onAvatar) {
        const av = new Image(); av.src = avatar; await av.decode();
        g.save(); g.beginPath(); g.rect(72, 460, 60, 60); g.clip();
        const m = Math.min(av.width, av.height); g.drawImage(av, (av.width - m) / 2, (av.height - m) / 2, m, m, 72, 460, 60, 60); g.restore();
        g.strokeStyle = "#0e1a14"; g.lineWidth = 2; g.strokeRect(72, 460, 60, 60);
        x = 150;
      }
      const name = (on.name && f.name.trim()) || "";
      const rest = parts.filter((p) => p !== name).join("   ");
      g.fillStyle = "#0e1a14"; g.font = "800 26px 'Bricolage Grotesque', 'Plus Jakarta Sans', system-ui, sans-serif";
      g.fillText(fit(name || rest || "Preparing on RENYXERA", 700 - x), x, rest && name ? 487 : 502);
      if (rest && name) { g.fillStyle = "#46544c"; g.font = "600 16px 'JetBrains Mono', ui-monospace, monospace"; g.fillText(fit(rest, 700 - x), x, 514); }
    }
    // Footer band (ink): referral on the left, other papers on the right.
    g.fillStyle = "#04170f"; g.fillRect(0, 556, 1200, 74);
    g.fillStyle = "#0f6b4a"; g.fillRect(0, 556, 1200, 4);
    g.fillStyle = "#4af5bf"; g.font = "800 20px 'Plus Jakarta Sans', system-ui, sans-serif";
    g.fillText("Join free with my link: bonus AI help for both of us", 60, 592);
    g.fillStyle = "#aabeb2"; g.font = "500 16px 'JetBrains Mono', ui-monospace, monospace";
    g.fillText(fit(link.replace(/^https?:\/\//, ""), 600), 60, 616);
    const others = BRANCH_SLUGS.filter((b) => b.slug !== mySlug).map((b) => b.short);
    g.textAlign = "right";
    g.fillStyle = "#aabeb2"; g.font = "600 14px 'JetBrains Mono', ui-monospace, monospace"; g.fillText("ALSO ON RENYXERA", 1150, 590);
    g.fillStyle = "#f0eee3"; g.font = "800 19px 'Plus Jakarta Sans', system-ui, sans-serif"; g.fillText(others.join("  ·  "), 1150, 616);
    g.textAlign = "left";
    return new Promise((r) => c.toBlob((b) => r(b), "image/png"));
  };

  // Live preview of exactly the image that will be shared.
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    if (!open) return;
    let alive = true;
    const t = setTimeout(async () => {
      const b = await draw().catch(() => null);
      if (alive && b) setPreview((old) => { if (old) URL.revokeObjectURL(old); return URL.createObjectURL(b); });
    }, 250);
    return () => { alive = false; clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, f.name, f.username, f.sid, on, onAvatar, avatar, mySlug, link]);

  const go = async (mode: "share" | "download") => {
    setBusy(true);
    try {
      const blob = await draw();
      if (!blob) return;
      track("share_clicked", null, "share_card");
      const file = new File([blob], "renyxera-gate-2027.png", { type: "image/png" });
      if (mode === "share" && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], text: `${text} ${link}` });
      } else {
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
      }
    } catch { /* cancelled */ } finally { setBusy(false); }
  };

  const field = (k: "name" | "username" | "sid", label: string) => (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={on[k]} onChange={(e) => setOn({ ...on, [k]: e.target.checked })} className="h-4 w-4 accent-[#0f6b4a]" />
      <span className="w-28 shrink-0 text-[var(--text-secondary)]">{label}</span>
      <input value={f[k]} readOnly tabIndex={-1} aria-readonly="true" placeholder={`Add it in your profile`} className={`min-w-0 flex-1 h-9 rounded-lg border border-[var(--border)] bg-[var(--surface-secondary)] px-3 text-sm ${on[k] ? "" : "opacity-40"}`} />
    </label>
  );

  return (
    <div className="mt-3">
      <button type="button" onClick={() => setOpen(!open)} className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-[var(--border)] text-sm font-semibold text-[var(--text-secondary)] hover:border-[#0f6b4a]/60 cursor-pointer">
        <UserRound className="w-4 h-4" /> Share as an image
      </button>
      {open && (
        <div className="mt-3 grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-start">
          <div className="min-w-0 space-y-2">
          <p className="text-xs text-[var(--text-muted)]">Optional: tick what you want to show on the card. The details come from your profile and can only be changed there. Leave all unticked for the standard RENYXERA card. Nothing is saved or uploaded.</p>
          <div className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={onAvatar} onChange={(e) => setOnAvatar(e.target.checked)} aria-label="Show avatar" className="h-4 w-4 accent-[#0f6b4a]" />
            <span className="w-28 shrink-0 text-[var(--text-secondary)]">Avatar</span>
            <span className={`flex min-w-0 flex-1 items-center gap-2 ${onAvatar ? "" : "opacity-40"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {avatar ? <img src={avatar} alt="" className="h-9 w-9 rounded-full border border-[var(--border)] object-cover" /> : <span className="h-9 w-9 rounded-full bg-[var(--surface-secondary)]" />}
              <span className="text-xs text-[var(--text-muted)]">Your profile avatar</span>
            </span>
          </div>
          {field("name", "Name")}{field("username", "Username")}{field("sid", "Student ID")}
          <div className="flex gap-2 pt-1">
            <button type="button" disabled={busy} onClick={() => go("share")} className="inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-[#0f6b4a] text-white text-sm font-bold cursor-pointer disabled:opacity-60"><Share2 className="w-4 h-4" /> Share</button>
            <button type="button" disabled={busy} onClick={() => go("download")} className="inline-flex items-center gap-2 h-9 px-4 rounded-lg border border-[var(--border)] text-sm font-semibold cursor-pointer disabled:opacity-60"><Download className="w-4 h-4" /> Download</button>
          </div>
          </div>
          <div className="min-w-0 lg:sticky lg:top-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {preview && <img src={preview} alt="Preview of your share card" className="w-full rounded-xl border border-[var(--border)] shadow-sm" />}
          </div>
        </div>
      )}
    </div>
  );
}

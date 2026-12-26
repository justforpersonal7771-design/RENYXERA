"use client";

/**
 * The Design Studio Looks' stylesheets (about 110 KB, every rule scoped to [data-look]) load only when a Look is in use or previewed,
 * so Classic users, which is almost everyone, do not parse them on every page.
 */
let once: Promise<unknown> | null = null;
export function loadLookCss(): Promise<unknown> {
  if (!once) once = Promise.all([import("@/app/looks.css"), import("@/app/looks-pro2.css"), import("@/app/looks-clay.css"), import("@/app/looks-details.css"), import("@/app/looks-studio.css")]).catch(() => { once = null; });
  return once;
}

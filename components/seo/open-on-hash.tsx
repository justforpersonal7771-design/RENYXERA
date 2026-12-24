"use client";

import { useEffect } from "react";

/** A link such as #operating-systems opens that subject's folded list and scrolls to it. */
export function OpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const el = document.getElementById(id);
      if (!el || el.tagName !== "ARTICLE") return;
      el.querySelectorAll("details").forEach((d) => { d.open = true; });
      requestAnimationFrame(() => el.scrollIntoView());
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}

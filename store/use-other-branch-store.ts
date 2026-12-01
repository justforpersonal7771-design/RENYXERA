"use client";

import { create } from "zustand";

/**
 * "Include questions from other branches' papers" (familiar topics only; see lib/branches/other-branch.ts).
 * One switch for the whole app, remembered per device. On by default: those questions were always in the pool, now they are labelled
 * and can be turned off in every screen that lists questions.
 */
const KEY = "renyxera_other_branches";
const read = (): boolean => { try { return typeof window === "undefined" ? true : localStorage.getItem(KEY) !== "off"; } catch { return true; } };

interface OtherBranchState { include: boolean; set: (v: boolean) => void }
export const useOtherBranchStore = create<OtherBranchState>((set) => ({
  include: read(),
  set: (v) => { try { localStorage.setItem(KEY, v ? "on" : "off"); } catch { /* private mode */ } set({ include: v }); },
}));

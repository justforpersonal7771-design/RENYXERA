"use client";

/** The interview date, kept on this device, shared by the Studio rail and Today. Dates are IST calendar days. */
import { useSyncExternalStore } from "react";
import { istDateStr } from "@/lib/time/ist";

const KEY = "renyxera_interview_date";
const EVT = "iv:date";
const sub = (cb: () => void) => { window.addEventListener(EVT, cb); window.addEventListener("storage", cb); return () => { window.removeEventListener(EVT, cb); window.removeEventListener("storage", cb); }; };
const get = () => { try { return localStorage.getItem(KEY) ?? ""; } catch { return ""; } };

export function setIvDate(v: string) {
  try { if (v) localStorage.setItem(KEY, v); else localStorage.removeItem(KEY); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVT));
}
export const daysBetween = (from: string, to: string) => Math.round((Date.parse(`${to}T00:00:00+05:30`) - Date.parse(`${from}T00:00:00+05:30`)) / 86_400_000);

/** { date: "YYYY-MM-DD" | "", days: whole IST days left, or null when unset } */
export function useIvDate() {
  const date = useSyncExternalStore(sub, get, () => "");
  const days = date ? daysBetween(istDateStr(), date) : null;
  return { date, days };
}

/** "Mon, 15 Dec" in IST */
export const ivDateLabel = (date: string) => new Date(`${date}T12:00:00+05:30`).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short" });

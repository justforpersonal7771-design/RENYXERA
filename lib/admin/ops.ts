/** Rules for switches, coupons and CSV export in the admin console. Pure, no path imports, so scripts/check-admin-roles.ts can test them. */
export const SWITCHES = {
  ai: { label: "AI Mentor and Tutor", line: "New AI replies stop. Saved answers and hints still open.", money: false },
  checkout: { label: "Payments", line: "Nobody can start a purchase. Plans already bought keep working.", money: true },
  battles: { label: "New challenges", line: "Nobody can create a battle. Running ones finish.", money: false },
  social: { label: "Social posting", line: "Scheduled Instagram and Telegram posts wait.", money: false },
} as const;
export type SwitchKey = keyof typeof SWITCHES;
export const SWITCH_KEYS = Object.keys(SWITCHES) as SwitchKey[];

/** Payments are the Owner's; everyone else with the right asks. The rest happens at once. */
export const switchNeedsApproval = (role: string, key: SwitchKey) => role !== "owner" && SWITCHES[key].money;

export type CouponInput = { code: string; percentOff: number | null; amountOffPaise: number | null; maxUses: number | null; expiresOn: string | null; note: string };

/** The same limits as the database (migration 0036), said in plain words. */
export function checkCoupon(c: CouponInput, today: string): string | null {
  if (!/^[A-Z0-9_-]{3,32}$/.test(c.code)) return "The code is 3 to 32 letters, numbers, - or _.";
  if ((c.percentOff === null) === (c.amountOffPaise === null)) return "Give either a percentage or an amount.";
  if (c.percentOff !== null && !(Number.isInteger(c.percentOff) && c.percentOff >= 1 && c.percentOff <= 60)) return "Percentage is 1 to 60.";
  if (c.amountOffPaise !== null && !(Number.isInteger(c.amountOffPaise) && c.amountOffPaise >= 100 && c.amountOffPaise <= 500000)) return "Amount is ₹1 to ₹5,000.";
  if (c.maxUses !== null && !(Number.isInteger(c.maxUses) && c.maxUses >= 1 && c.maxUses <= 100000)) return "Uses is 1 or more, or empty for no limit.";
  if (c.expiresOn !== null && c.expiresOn < today) return "The last day is in the past.";
  if (c.note.length > 200) return "The note is too long.";
  return null;
}

/** A cell that starts with = + - @ is run as a formula by spreadsheets, so it is prefixed. */
export function toCsv(rows: (string | number | boolean | null | undefined)[][]): string {
  return rows.map((r) => r.map((v) => {
    let s = v === null || v === undefined ? "" : String(v);
    if (typeof v === "string" && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }).join(",")).join("\r\n");
}

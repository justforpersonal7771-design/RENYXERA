/** Titles saved in the database may still hold a long dash ("All-India Mock #4 - Sun, 25 Oct"). Show a colon instead. */
export const plainTitle = (t: string | null | undefined): string => (t ?? "").replace(/\s[\u2014\u2013]\s/g, ": ");

import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

/** IBM Plex for the Interview Studio (words) and Plex Mono (numbers, timers). Class names that define --font-plex-sans and --font-plex-mono. */
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-plex-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-mono", display: "swap" });
export const studioFonts = `${plexSans.variable} ${plexMono.variable}`;

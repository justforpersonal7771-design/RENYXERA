import { Eagle_Lake, Holtwood_One_SC, Slackey, Uncial_Antiqua } from "next/font/google";

// Citadel Clash faces (owner's picks, 28 Dec 2026), one per job. None of them is used outside the game.
/** Titles and big headings only. */
export const uncial = Uncial_Antiqua({ weight: "400", subsets: ["latin"], variable: "--font-uncial", display: "swap", preload: false });
/** Buttons and labels. */
export const slackey = Slackey({ weight: "400", subsets: ["latin"], variable: "--font-slackey", display: "swap", preload: false });
/** Clock, score, rating and ranks. */
export const holtwood = Holtwood_One_SC({ weight: "400", subsets: ["latin"], variable: "--font-holtwood", display: "swap", preload: false });
/** Battle messages and short text. Question and answer text stays in the app's reading font. */
export const eagle = Eagle_Lake({ weight: "400", subsets: ["latin"], variable: "--font-eagle", display: "swap", preload: false });

export const clashFonts = `${uncial.variable} ${slackey.variable} ${holtwood.variable} ${eagle.variable}`;

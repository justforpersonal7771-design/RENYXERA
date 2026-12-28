import { clashFonts } from "@/lib/game/display-font";
import "./game.css";
import { GameShell } from "@/components/game/game-shell";

/** Battles is a game (R31): every /citadel-clash screen renders inside the full-screen Duel Table shell. */
export default function BattlesLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${clashFonts} contents`}><GameShell>{children}</GameShell></div>;
}

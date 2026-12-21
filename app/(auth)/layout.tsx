import Link from "next/link";
import { BrandPlate } from "@/components/brand/wordmark";
import { AuthTabs } from "@/components/auth/auth-tabs";

const POINTS = [
  ["01", "Practice by topic", "Every question comes with a worked answer."],
  ["02", "A plan for your date", "Set your exam date once. The plan adjusts as you go."],
  ["03", "Your progress, kept", "Sign in and it follows you to every device."],
];

/**
 * Shell for /login, /signup and /reset-password. Its own route group so it renders
 * without the app topbar. Wide screens get a split sheet: a forest poster panel on
 * the left, the form on the right. Phones get the form first with a short headline.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full overflow-y-auto custom-scrollbar bg-[var(--surface)]">
      <div className="grid min-h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <aside className="auth-aside relative hidden flex-col justify-between overflow-hidden bg-[#0e1a14] p-12 text-[#f0eee3] lg:flex">
          <Link href="/" aria-label="RENYXERA home" className="flex items-center" style={{ ["--bp-tx" as string]: "#f0eee3" }}>
            <BrandPlate size="md" />
          </Link>
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#4af5bf]">GATE CSE 2027</p>
            <h2 className="mt-4 text-5xl font-black leading-[1.02] tracking-tight xl:text-6xl">
              Practise what <span className="text-[#4af5bf]">moves</span> your rank.
            </h2>
            <ul className="mt-10 max-w-md divide-y divide-[#f0eee3]/15 border-y border-[#f0eee3]/15">
              {POINTS.map(([n, t, d]) => (
                <li key={n} className="flex gap-5 py-4">
                  <span className="font-mono text-xs font-bold text-[#4af5bf]">{n}</span>
                  <span>
                    <span className="block text-base font-bold">{t}</span>
                    <span className="block text-sm text-[#f0eee3]/70">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0eee3]/50">RENYXERA</p>
        </aside>

        <main className="auth-main mx-auto flex w-full max-w-xl flex-col justify-center px-5 py-4 sm:px-10 lg:max-w-none lg:px-[clamp(40px,7vw,120px)]">
          <div className="mx-auto w-full max-w-md">
            <AuthTabs />
            <div className="auth-rise">{children}</div>
          </div>
        </main>
      </div>
    </div>
  );
}

import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  CASE_COUNT,
  LEARNING_LEVEL_COUNT,
  LEARNING_PATH_COUNT,
  MECHANISM_COUNT,
  PLATFORM_STAT_LINE,
  PRACTICE_MODE_COUNT,
} from "@/lib/content/platform-meta";

const nav = [
  { to: "/", label: "Home", code: "00" },
  { to: "/workspace", label: "Workspace", code: "01" },
  { to: "/practice", label: "Practice Mode", code: "02" },
  { to: "/arena", label: "Formulation Arena", code: "03" },
  { to: "/atlas", label: "Mechanism Atlas", code: "04" },
  { to: "/graph", label: "Graph Explorer", code: "05" },
  { to: "/loops", label: "Symptom Loop Builder", code: "06" },
  { to: "/learning-paths", label: "Learning Paths", code: "07" },
  { to: "/levels", label: "Learning Levels", code: "08" },
  { to: "/evidence", label: "Evidence Standards", code: "09" },
  { to: "/glossary", label: "Glossary", code: "10" },
  { to: "/coverage-map", label: "Coverage Map", code: "11" },
  { to: "/submit", label: "Draft a Contribution", code: "12" },
  { to: "/ethics", label: "Ethics & Scope", code: "13" },
  { to: "/about", label: "About & FAQ", code: "14" },
] as const;

export function Layout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <div className="flex-1 mx-auto w-full max-w-[1400px] px-6 flex gap-8 py-8">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-6 space-y-8">
            <Link to="/" className="block group">
              <div className="font-serif text-2xl leading-none text-ink">
                Open
                <br />
                Mechanism
                <br />
                Lab
              </div>
              <div className="mt-2 text-[10px] uppercase tracking-wide text-muted-foreground">
                {PLATFORM_STAT_LINE}
              </div>
            </Link>

            <nav className="space-y-px border-l hairline pl-4">
              {nav.map((n) => {
                const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
                return (
                  <Link
                    key={n.to}
                    to={n.to}
                    className={`flex items-baseline gap-3 py-1.5 text-[15px] transition-colors ${active ? "text-ink" : "text-muted-foreground hover:text-ink"}`}
                  >
                    <span
                      className={`font-mono text-[11px] ${active ? "text-indigo" : "text-muted-foreground/60"}`}
                    >
                      {n.code}
                    </span>
                    <span className={active ? "font-medium" : ""}>{n.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground border-t hairline pt-4 space-y-1">
              <div className="text-ink/70 mb-1">What's available</div>
              <div>
                mechanisms: <span className="text-ink">{MECHANISM_COUNT}</span>
              </div>
              <div>
                simulated cases: <span className="text-ink">{CASE_COUNT}</span>
              </div>
              <div>
                practice modes: <span className="text-ink">{PRACTICE_MODE_COUNT}</span>
              </div>
              <div>
                learning paths: <span className="text-ink">{LEARNING_PATH_COUNT}</span>
              </div>
              <div>
                learning levels: <span className="text-ink">{LEARNING_LEVEL_COUNT}</span>
              </div>
              <div>
                local drafts: <span className="text-ink">supported</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile nav */}
        <div className="lg:hidden fixed top-4 right-4 z-40">
          <button
            onClick={() => setOpen(!open)}
            className="rounded-sm border hairline bg-paper px-3 py-1.5 text-xs font-mono uppercase tracking-widest"
          >
            {open ? "Close" : "Menu"}
          </button>
          {open && (
            <div className="absolute right-0 mt-2 w-64 rounded-sm border hairline bg-paper p-4 shadow-xl">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="block py-1.5 text-sm"
                >
                  <span className="font-mono text-[10px] text-muted-foreground mr-2">{n.code}</span>
                  {n.label}
                </Link>
              ))}
            </div>
          )}
        </div>

        <main className="flex-1 min-w-0">
          <Outlet />
        </main>
      </div>

      <footer className="border-t hairline mt-12">
        <div className="mx-auto max-w-[1400px] px-6 py-8 space-y-4 text-[11px] font-mono uppercase tracking-wide text-muted-foreground">
          <div className="flex flex-wrap gap-3 items-baseline justify-between">
            <div className="space-y-1">
              <div className="text-ink font-serif text-base normal-case tracking-normal">
                Open Mechanism Lab
              </div>
              <div className="normal-case tracking-normal text-amber text-[10px]">
                Educational only · Fictional and synthetic cases only · Not clinical decision
                support
              </div>
            </div>
            <nav className="flex flex-wrap gap-x-4 gap-y-1">
              <Link to="/ethics" className="hover:text-ink">
                Ethics &amp; Scope
              </Link>
              <Link to="/about" className="hover:text-ink">
                About &amp; FAQ
              </Link>
              <Link to="/about" hash="feedback" className="hover:text-ink">
                Feedback / Contact
              </Link>
            </nav>
          </div>
          <div className="flex flex-wrap gap-3 justify-between border-t hairline pt-3">
            <span>© Open Mechanism Lab</span>
            <span className="normal-case tracking-normal text-foreground/70">
              Content licensed CC BY-SA 4.0 · Code license: MIT
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

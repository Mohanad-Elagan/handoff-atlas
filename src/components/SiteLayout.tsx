import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Link } from "@tanstack/react-router";
import { Activity, ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 grid gap-3 sm:grid-cols-[1fr_auto] items-start">
        <div className="flex gap-2 items-start text-xs text-slate-600">
          <ShieldCheck className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Prototype for research and educational use only. Not a diagnostic tool, not emergency
            support, and not a replacement for licensed clinical care. All data shown is synthetic.
          </p>
        </div>
        <div className="text-[11px] text-slate-500 font-mono">
          ContinuityIQ-DT · build 0.4 · research demo
        </div>
      </div>
    </footer>
  );
}

export function PageShell({
  children,
  title,
  eyebrow,
  description,
  actions,
}: {
  children: React.ReactNode;
  title?: string;
  eyebrow?: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-[#f7f8fb]">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-30 h-14 border-b border-slate-200 bg-white/85 backdrop-blur flex items-center gap-2 px-3 sm:px-4">
            <SidebarTrigger className="text-slate-700" />
            <Link to="/" className="md:hidden flex items-center gap-2 font-semibold text-slate-900">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-slate-950 text-sky-300">
                <Activity className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm">ContinuityIQ-DT</span>
            </Link>
            <div className="ml-auto flex items-center gap-3 text-[11px] text-slate-500">
              <span className="hidden sm:inline-flex items-center gap-1.5 font-mono">
                <span className="relative inline-flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                pathway online
              </span>
              <span className="hidden sm:inline text-slate-300">·</span>
              <span className="hidden sm:inline">synthetic cohort · n=22</span>
            </div>
          </header>

          {(title || eyebrow || description || actions) && (
            <div className="border-b border-slate-200 bg-white">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  {eyebrow && (
                    <p className="text-[10px] uppercase tracking-[0.18em] text-sky-700 font-semibold">
                      {eyebrow}
                    </p>
                  )}
                  {title && (
                    <h1 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-slate-900">
                      {title}
                    </h1>
                  )}
                  {description && (
                    <p className="mt-1 text-sm text-slate-600 max-w-2xl">{description}</p>
                  )}
                </div>
                {actions && <div className="flex items-center gap-2">{actions}</div>}
              </div>
            </div>
          )}

          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </div>
    </SidebarProvider>
  );
}

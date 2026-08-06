import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

type PageShellProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export function PageShell({ title, subtitle, children }: PageShellProps) {
  return (
    <div className="min-h-screen text-slate-100">
      <SiteHeader />
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 lg:px-8 lg:py-20 page-enter">
        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-soft backdrop-blur">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-100">{title}</h1>
          <p className="mt-3 max-w-2xl text-slate-300">{subtitle}</p>
          <div className="mt-6">
            <Link
              href="/"
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-cyan-200/70 hover:bg-cyan-300/10"
            >
              Back to Home
            </Link>
          </div>
        </section>
        {children}
      </main>
    </div>
  );
}

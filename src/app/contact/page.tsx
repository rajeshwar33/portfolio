import { PageShell } from "@/components/PageShell";

export default function ContactPage() {
  return (
    <PageShell
      title="Contact"
      subtitle=""
    >
      <section className="grid gap-4 md:grid-cols-3">
        <a href="tel:+919600128723" className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-cyan-200/60">
          <p className="text-slate-200">+91 9600128723</p>
        </a>
        <a href="mailto:rajeshwar.m.27599@gmail.com" className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-cyan-200/60">
          <p className="text-slate-200">rajeshwar.m.27599@gmail.com</p>
        </a>
        <a href="https://www.linkedin.com/in/rajeshwar-m" target="_blank" rel="noreferrer" className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-soft transition hover:-translate-y-0.5 hover:border-cyan-200/60">
          <p className="text-slate-200">linkedin.com/in/rajeshwar-m</p>
        </a>
      </section>
    </PageShell>
  );
}

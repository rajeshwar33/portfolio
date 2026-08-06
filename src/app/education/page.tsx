import { PageShell } from "@/components/PageShell";

export default function EducationPage() {
  return (
    <PageShell
      title="Education"
      subtitle="Academic foundation and distinctions that shaped my engineering approach."
    >
      <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-soft">
        <h2 className="text-2xl font-semibold text-slate-100">Indian Institute of Technology (BHU), Varanasi</h2>
        <p className="mt-3 text-slate-200">B.Tech (Hons) in Pharmaceutical Engineering and Technology</p>
        <p className="mt-1 text-slate-300">2017 - 2021</p>
        <p className="mt-5 font-mono text-sm uppercase tracking-[0.18em] text-cyan-300">CGPA 9.28/10 // Department Rank 2 (Silver Medal)</p>
      </section>
    </PageShell>
  );
}

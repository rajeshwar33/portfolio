import { PageShell } from "@/components/PageShell";
import { skills } from "@/data/portfolio";

export default function SkillsPage() {
  return (
    <PageShell
      title="Skills"
      subtitle="Full stack capabilities across frontend, backend, tooling, and engineering practices."
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Object.entries(skills).map(([category, items]) => (
          <article key={category} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-soft">
            <h2 className="text-lg font-semibold text-slate-100">{category}</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {items.map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

import { PageShell } from "@/components/PageShell";
import { experience } from "@/data/portfolio";

export default function WorkExperiencePage() {
  return (
    <PageShell
      title="Work Experience"
      subtitle="Professional journey, full-stack ownership, and impact delivered across enterprise products."
    >
      <section className="space-y-5">
        {experience.map((item) => (
          <article key={item.role} className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-soft">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-100">{item.role}</h2>
                <p className="text-cyan-300">{item.company}</p>
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">{item.period}</p>
            </div>
            <ul className="mt-4 space-y-2 text-slate-300">
              {item.highlights.map((point) => (
                <li key={point} className="list-disc pl-5">
                  {point}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

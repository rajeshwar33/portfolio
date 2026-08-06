import { PageShell } from "@/components/PageShell";
import { projects } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <PageShell
      title="Projects"
      subtitle="Selected work highlighting architecture choices, implementation quality, and measurable outcomes."
    >
      <section className="grid gap-5 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-slate-100">{project.title}</h2>
            <p className="mt-3 text-slate-300">{project.summary}</p>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

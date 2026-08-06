import { PageShell } from "@/components/PageShell";
import { achievements } from "@/data/portfolio";

export default function AchievementsPage() {
  return (
    <PageShell
      title="Achievements"
      subtitle="Notable recognitions and delivery outcomes across product engineering work."
    >
      <section className="grid gap-4 md:grid-cols-2">
        {achievements.map((item) => (
          <article key={item} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-soft">
            <p className="text-slate-300">{item}</p>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

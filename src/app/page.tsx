import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { exploreCards, stats } from "@/data/portfolio";
import { withBasePath } from "@/lib/paths";

export default function Home() {
  return (
    <div className="min-h-screen text-slate-100">
      <SiteHeader />
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-14 lg:px-8 lg:py-20 page-enter">
        <section className="grid items-center gap-8 rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-soft backdrop-blur lg:grid-cols-[0.92fr_1.08fr] lg:p-12">
          <div className="mx-auto w-full max-w-sm rounded-[1.7rem] bg-gradient-to-br from-cyan-300/35 via-slate-800/60 to-indigo-400/30 p-[1px] shadow-cyan">
            <div className="overflow-hidden rounded-[1.65rem] bg-gradient-to-b from-slate-800/90 to-slate-950 p-2">
              <img
                src={withBasePath("/profile.jpg")}
                alt="Rajeshwar Muneeswaran"
                className="h-[24rem] w-full rounded-[1.35rem] object-cover object-top saturate-105 contrast-105"
              />
            </div>
          </div>

          <div className="space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.27em] text-cyan-300">Full Stack Developer</p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-slate-100 sm:text-5xl">
              Hi, I am Rajeshwar Muneeswaran
            </h1>
            <p className="text-xl text-slate-200">
              Full stack software engineer building fast, accessible, and reliable product experiences.
            </p>
            <p className="max-w-2xl text-base text-slate-300">
                Based in Chennai, India, with experience across React, Redux Toolkit, Java Spring Boot APIs, and enterprise
                financial product delivery at Fiserv.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={withBasePath("/resume.pdf")} className="rounded-full bg-cyan-300 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-200">
                Download Resume
              </a>
              <Link
                href="/contact"
                className="rounded-full border border-white/20 bg-white/5 px-5 py-3 font-medium text-slate-100 transition hover:border-cyan-200/70 hover:bg-cyan-300/10"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="space-y-2 text-center">
            <h2 className="font-mono text-3xl font-semibold uppercase tracking-[0.12em] text-cyan-300">Explore My Portfolio</h2>
            <p className="text-slate-300">Open any section to view role-specific details and technical highlights.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {exploreCards.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group rounded-2xl border border-white/10 bg-slate-900/70 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-200/50 hover:shadow-soft"
              >
                <h3 className="mt-2 font-mono text-xl font-semibold uppercase tracking-[0.08em] text-cyan-300">{card.title}</h3>
                <p className="mt-2 text-sm text-slate-300">{card.subtitle}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-center md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-semibold text-slate-100">{stat.value}</p>
              <p className="text-sm text-slate-300">{stat.label}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

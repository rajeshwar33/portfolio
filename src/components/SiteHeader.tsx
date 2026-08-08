"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { withBasePath } from "@/lib/paths";

const links = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/work-experience" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="text-lg font-semibold tracking-tight text-slate-100">
          Portfolio
        </Link>
        <div className="hidden gap-4 text-sm text-slate-300 md:flex">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? "text-cyan-300" : "transition hover:text-cyan-300"}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <a
          href={withBasePath("/resume.pdf")}
          className="rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200/80 hover:bg-cyan-300/20"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}

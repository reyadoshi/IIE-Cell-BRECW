"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#roles", label: "Team" },
  { href: "#structure", label: "Structure" },
  { href: "#journey", label: "Journey" },
  { href: "#framework", label: "Charter" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-black/[0.06] bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1340px] items-center justify-between px-5 sm:px-8">
        <a
          href="http://www.brecw.ac.in/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3"
        >
          <Image
            src="/assets/images/brecw-logo.png"
            alt="BRECW emblem"
            width={36}
            height={36}
            className="h-9 w-9 object-contain"
          />
          <div className="leading-tight">
            <span className="block font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.08em] text-[var(--ink)] uppercase">
              IIE Cell <span className="text-[var(--accent)]">/</span> BRECW
            </span>
            <span className="hidden text-[10px] text-[var(--muted)] sm:block">
              Bhoj Reddy Engineering College for Women
            </span>
          </div>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-7 text-[13px] font-medium text-[var(--muted)] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-black/[0.07] bg-[var(--bg-page)] px-2.5 py-1 lg:flex">
            <Image
              src="/assets/images/naac-a.png"
              alt="NAAC A Grade"
              width={22}
              height={18}
              className="h-4 w-5 object-contain"
            />
            <span className="text-[10px] font-semibold text-[var(--ink)]">
              NAAC A
            </span>
          </div>

          <a
            href="#calendar"
            className="hidden items-center gap-1.5 rounded-full bg-[var(--ink)] px-4 py-2 text-xs font-medium text-white transition hover:bg-[var(--accent)] md:inline-flex"
          >
            Activity plan
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-3.5 py-2 text-xs font-medium text-[var(--ink)] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col border-t border-black/[0.06] bg-white px-5 py-4 md:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2.5 text-sm font-medium text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#calendar"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-between rounded-full bg-[var(--ink)] px-4 py-2.5 text-sm font-medium text-white"
          >
            Activity plan
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      )}
    </header>
  );
}

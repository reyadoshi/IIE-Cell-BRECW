"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";

const QUICK_JUMPS = [
  { label: "01. THE CLUB", href: "#about" },
  { label: "02. LEADERSHIP", href: "#roles" },
  { label: "03. PIPELINE", href: "#journey" },
  { label: "04. 4-WEEK SPRINT", href: "#calendar" },
  { label: "05. CHARTER", href: "#framework" },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Bhoj+Reddy+Engineering+College+for+Women+Vinay+Nagar+Saidabad+Hyderabad+500059";

export function FooterSection() {
  return (
    <footer className="bg-white text-[#09090B]">
      {/* Closing Headline Banner */}
      <div className="border-b border-[#09090B] px-5 py-16 text-center sm:px-8 sm:py-20">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-[family-name:var(--font-poster)] text-[clamp(2.5rem,6vw,4.8rem)] leading-[0.95] font-extrabold tracking-[-0.02em] text-[#09090B] uppercase">
            BRING AN IDEA. BUILD WHAT COMES NEXT.
          </h2>
          <p className="mt-3 font-mono text-[11px] tracking-widest text-[#52525B] uppercase">
            BRECW IIE CELL // COHORT 2026–27
          </p>
        </div>
      </div>

      {/* 3-Column Swiss Architectural Grid */}
      <div
        className="border-b border-[#09090B] bg-[#F3F4F6]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(9, 9, 11, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 divide-y divide-[#09090B] md:grid-cols-3 md:divide-x md:divide-y-0">
          {/* Column 1: Cell Identity */}
          <div className="relative p-7 sm:p-9">
            <span
              aria-hidden="true"
              className="absolute -left-1.5 -top-3 hidden font-mono text-sm text-[#09090B] md:block"
            >
              +
            </span>
            <span className="inline-block rounded-full bg-[#CCFF00] px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#09090B] uppercase">
              BRECW // IIE CELL
            </span>
            <h3 className="mt-4 font-[family-name:var(--font-poster)] text-xl leading-tight font-extrabold tracking-tight text-[#09090B] uppercase">
              INNOVATION, INCUBATION &amp; ENTREPRENEURSHIP CELL
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#52525B]">
              Institution&apos;s Innovation Council (IIC) • Bhoj Reddy Engineering
              College for Women. Empowering women engineers to build and launch
              from campus.
            </p>
            <p className="mt-5 font-mono text-[10px] tracking-wider text-[#52525B]">
              Established 2026–27 • Hyderabad, India
            </p>
          </div>

          {/* Column 2: Location & Proper Google Maps Link */}
          <div className="relative p-7 sm:p-9">
            <span
              aria-hidden="true"
              className="absolute -left-1.5 -top-3 hidden font-mono text-sm text-[#09090B] md:block"
            >
              +
            </span>
            <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#52525B] uppercase">
              LOCATION // HYDERABAD
            </p>
            <p className="mt-4 text-sm leading-relaxed font-medium text-[#09090B]">
              Vinay Nagar, Santosh Nagar Crossroads, Saidabad, Hyderabad,
              Telangana — 500059
            </p>
            <div className="mt-3 inline-block rounded border border-black/15 bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-[#52525B]">
              17.3524° N, 78.5042° E
            </div>

            <div className="mt-5">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="no-print inline-flex items-center gap-1.5 rounded-full border border-[#09090B] bg-[#CCFF00] px-4 py-2 font-mono text-[11px] font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#09090B] hover:text-[#CCFF00]"
              >
                <span>[ OPEN IN MAPS ↗ ]</span>
              </a>
            </div>
          </div>

          {/* Column 3: Navigation Quick Jumps (No Socials) */}
          <div className="relative p-7 sm:p-9">
            <span
              aria-hidden="true"
              className="absolute -left-1.5 -top-3 hidden font-mono text-sm text-[#09090B] md:block"
            >
              +
            </span>
            <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#52525B] uppercase">
              NAVIGATION // QUICK JUMPS
            </p>
            <ul className="mt-4 space-y-2 font-mono text-xs font-bold tracking-wider text-[#09090B]">
              {QUICK_JUMPS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2 transition hover:text-[#2563EB]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-black/10 pt-3">
              <a
                href="http://www.brecw.ac.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#2563EB] hover:underline"
              >
                brecw.ac.in <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Cropped Wordmark + Back to Top */}
      <div className="relative overflow-hidden border-b border-[#09090B] bg-white px-5 pt-6 sm:px-8">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between">
          <div className="-mb-4 select-none font-[family-name:var(--font-poster)] text-[clamp(3.8rem,15vw,12rem)] leading-[0.82] font-extrabold tracking-[-0.03em] text-[#09090B] uppercase">
            BRECW IIE &apos;26
          </div>

          <a
            href="#"
            aria-label="Back to top"
            className="no-print relative z-10 flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-full border border-[#09090B] bg-[#CCFF00] text-center font-mono text-[8.5px] leading-tight font-bold text-[#09090B] uppercase shadow-sm transition hover:scale-105 sm:h-20 sm:w-20 sm:text-[9.5px]"
          >
            <span>BACK</span>
            <span>TO TOP</span>
            <ArrowUp className="mt-0.5 h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#F7F7F5] px-5 py-3.5 text-center font-mono text-[10px] font-semibold tracking-[0.14em] text-[#52525B] uppercase sm:px-8">
        © 2026–27 BRECW IIE CELL • DESIGNED IN SWISS ARCHITECTURAL GRID • ALL RIGHTS RESERVED
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MENU_ITEMS = [
  { num: "01", label: "About IIE Cell", href: "#about" },
  { num: "02", label: "Team & Leadership (18 Cards)", href: "#roles" },
  { num: "03", label: "From Spark to Startup", href: "#journey" },
  { num: "04", label: "A Month of Momentum", href: "#calendar" },
  { num: "05", label: "Operating Framework", href: "#framework" },
];

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const FLIP_WORDS = ["FOR TOMORROW.", "TOGETHER."];

export function LumeHeroStage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const leftSplitRef = useRef<HTMLDivElement>(null);
  const rightSplitRef = useRef<HTMLDivElement>(null);
  const limeWipeRef = useRef<HTMLSpanElement>(null);

  // Cycle TOGETHER. <-> TOMORROW. every 2.8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % FLIP_WORDS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // GSAP ScrollTrigger: Pin Hero, split typography horizontally, expand #CCFF00 wipe vertically
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=110%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      tl.to(
        leftSplitRef.current,
        {
          xPercent: -48,
          opacity: 0.15,
          ease: "power2.inOut",
        },
        0
      )
        .to(
          rightSplitRef.current,
          {
            xPercent: 48,
            opacity: 0.15,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          limeWipeRef.current,
          {
            scaleY: 26,
            scaleX: 1.25,
            rotate: 0,
            ease: "power2.inOut",
          },
          0.1
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const triggerFlip = () => {
    setWordIndex((prev) => (prev + 1) % FLIP_WORDS.length);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="BRECW IIE Cell Hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-b border-black/15 bg-[#F7F7F5] text-[#09090B]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(9, 9, 11, 0.14) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      {/* Top Header Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-black/15 px-5 py-3 sm:px-8">
        <div className="flex items-center gap-3.5 sm:gap-5">
          <a
            href="http://www.brecw.ac.in/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5"
          >
            <img
              src={`${BASE_PATH}/assets/images/brecw-logo.png`}
              alt="BRECW emblem"
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            <span className="font-[family-name:var(--font-poster)] text-lg font-extrabold tracking-tight text-[#09090B] uppercase sm:text-xl">
              BRECW // IIE CELL
            </span>
          </a>
          <span className="hidden font-mono text-[9.5px] leading-tight tracking-wider text-[#52525B] uppercase sm:block">
            17.3524° N,
            <br />
            78.9042° E
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 rounded-full border border-black/15 bg-white px-2.5 py-1 sm:flex">
            <img
              src={`${BASE_PATH}/assets/images/naac-a.png`}
              alt="NAAC A Grade"
              width={20}
              height={16}
              className="h-4 w-5 object-contain"
            />
            <span className="font-mono text-[9.5px] font-bold tracking-wider text-[#09090B] uppercase">
              NAAC A
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="no-print inline-flex items-center gap-2.5 rounded-full border border-[#09090B] bg-white px-4 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[#09090B] uppercase transition hover:bg-[#09090B] hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#09090B]" />
            <span>MENU</span>
            <span className="text-sm leading-none">≡</span>
          </button>
        </div>
      </header>

      {/* Main Poster Canvas */}
      <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 py-2 sm:px-8">
        {/* Corner & Center Registration Crosshairs */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-4 font-mono text-sm text-black/40 sm:left-7"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-4 font-mono text-sm text-black/40 sm:right-7"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 left-4 font-mono text-sm text-black/40 sm:left-7"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-4 font-mono text-sm text-black/40 sm:right-7"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-10 font-mono text-[10px] tracking-widest text-[#52525B] sm:right-10"
        >
          2026–27
        </span>

        {/* Center Crosshair */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[34%] hidden -translate-x-1/2 font-mono text-2xl font-light text-black/35 md:block"
        >
          +
        </span>

        {/* Stacked Poster Typography (Viewport-height aware so nothing cuts off) */}
        <div className="relative z-10 select-none font-[family-name:var(--font-poster)] uppercase">
          {/* Upper Split Group (Slides Left on Scroll) */}
          <div ref={leftSplitRef} className="will-change-transform">
            {/* Line 1: BIG IDEAS. */}
            <div className="relative text-[clamp(3.3rem,min(11.5vw,13.6vh),9.5rem)] leading-[0.84] font-extrabold tracking-[-0.02em] text-[#09090B]">
              BIG IDEAS.
              <motion.span
                whileHover={{ scale: 1.06, rotate: -8 }}
                className="mt-1 inline-flex -rotate-12 items-center rounded-full bg-[#CCFF00] px-3 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#09090B] shadow-sm sm:ml-5 sm:align-middle sm:text-xs"
              >
                [ DISCOVER ↗ ]
              </motion.span>
            </div>

            {/* Line 2: BOLD */}
            <div className="text-[clamp(3.3rem,min(11.5vw,13.6vh),9.5rem)] leading-[0.84] font-extrabold tracking-[-0.02em] text-[#09090B]">
              BOLD
            </div>
          </div>

          {/* Line 3: BEGINNINGS. with Volt Lime Highlight Wipe Bar */}
          <div className="relative inline-block">
            <span
              ref={limeWipeRef}
              aria-hidden="true"
              className="absolute -inset-x-4 bottom-0.5 top-1.5 z-0 origin-center -rotate-[1.2deg] bg-[#CCFF00] will-change-transform"
            />
            <span className="relative z-10 text-[clamp(3.3rem,min(11.5vw,13.6vh),9.5rem)] leading-[0.86] font-extrabold tracking-[-0.02em] text-[#09090B]">
              BEGINNINGS.
            </span>

            {/* Cobalt CREATE Circular Stamp */}
            <motion.div
              whileHover={{ scale: 1.08, rotate: 10 }}
              className="absolute -right-2 -top-6 z-20 flex h-14 w-14 flex-col items-center justify-center rounded-full bg-[#2563EB] text-white shadow-md sm:-right-7 sm:-top-8 sm:h-16 sm:w-16"
            >
              <span className="text-[8px] leading-none">✦</span>
              <span className="my-0.5 font-mono text-[9px] font-bold tracking-wider sm:text-[10px]">
                CREATE
              </span>
              <span className="text-[8px] leading-none">✦</span>
            </motion.div>

            {/* Dark [ COHORT '26 ] Sticker */}
            <motion.div
              whileHover={{ scale: 1.05, rotate: -4 }}
              className="absolute -bottom-2.5 right-6 z-20 -rotate-6 rounded bg-[#18181B] px-2.5 py-0.5 font-mono text-[9.5px] font-bold tracking-wider text-white shadow-sm sm:right-12 sm:text-[11px]"
            >
              [ COHORT &apos;26 ]
            </motion.div>
          </div>

          {/* Lower Split Group (Slides Right on Scroll) */}
          <div ref={rightSplitRef} className="will-change-transform">
            {/* Line 4: BUILT (Hollow Outline Stroke Text) */}
            <div className="relative mt-0.5 flex items-center gap-6">
              <span
                className="text-[clamp(3.3rem,min(11.5vw,13.6vh),9.5rem)] leading-[0.84] font-extrabold tracking-[-0.02em] text-transparent"
                style={{ WebkitTextStroke: "2px #09090B" }}
              >
                BUILT
              </span>

              <div className="hidden items-center gap-2 font-mono text-[10px] tracking-widest text-[#52525B] sm:flex">
                <span className="text-base text-black/45">+</span>
                <span>STAGE 01</span>
              </div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className="ml-auto hidden rotate-6 items-center gap-1.5 rounded-full border border-[#09090B] bg-[#F7F7F5] px-4 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[#09090B] sm:inline-flex"
              >
                <span>BRECW // HYD</span>
                <span>✦</span>
              </motion.div>
            </div>

            {/* Line 5: Interactive 3D Vertical Slot-Flip (FOR TOMORROW. <-> TOGETHER.) */}
            <div
              role="button"
              tabIndex={0}
              aria-label="Toggle between FOR TOMORROW and TOGETHER"
              onClick={triggerFlip}
              onMouseEnter={triggerFlip}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerFlip();
                }
              }}
              className="relative inline-block cursor-pointer overflow-hidden"
              style={{ perspective: "900px" }}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={FLIP_WORDS[wordIndex]}
                  initial={{ rotateX: 85, y: "45%", opacity: 0 }}
                  animate={{ rotateX: 0, y: "0%", opacity: 1 }}
                  exit={{ rotateX: -85, y: "-45%", opacity: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 22,
                    mass: 0.8,
                  }}
                  className="block origin-center text-[clamp(3.3rem,min(11.5vw,13.6vh),9.5rem)] leading-[0.86] font-extrabold tracking-[-0.02em] text-[#2563EB] will-change-transform"
                  style={{ WebkitTextStroke: "1.5px #09090B" }}
                >
                  {FLIP_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Diagonal Black & Acid-Lime Ticker Banner */}
      <div className="relative z-20 -mx-6 my-1 -rotate-[1.4deg] bg-[#09090B] py-2 text-[#CCFF00] shadow-md">
        <div className="flex items-center justify-center gap-5 overflow-hidden whitespace-nowrap font-mono text-[10.5px] font-bold tracking-[0.16em] uppercase sm:text-xs">
          <span>✦ INNOVATION</span>
          <span>✦ INCUBATION</span>
          <span>✦ ENTREPRENEURSHIP</span>
          <span>✦ BHOJ REDDY ENGINEERING COLLEGE FOR WOMEN</span>
          <span className="hidden md:inline">✦ INNOVATION</span>
          <span className="hidden md:inline">✦ INCUBATION</span>
        </div>
      </div>

      {/* Bottom Footer Strip */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 py-3 sm:px-8">
        <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#52525B] uppercase">
          01 // SCROLL TO COMMENCE THE CYCLE
        </span>

        <a
          href="#about"
          aria-label="Scroll to About IIE Cell"
          className="no-print flex h-9 w-9 items-center justify-center rounded-full border border-[#09090B] bg-white text-[#09090B] transition hover:bg-[#2563EB] hover:text-white"
        >
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>

      {/* Fullscreen Index Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="no-print fixed inset-0 z-50 flex flex-col justify-between bg-[#F7F7F5] px-6 py-6 sm:px-10 sm:py-8"
          >
            <div className="flex items-center justify-between border-b border-black/15 pb-5">
              <div className="flex items-center gap-3">
                <img
                  src={`${BASE_PATH}/assets/images/brecw-logo.png`}
                  alt="BRECW emblem"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
                <span className="font-[family-name:var(--font-poster)] text-lg font-extrabold tracking-wide uppercase">
                  BRECW // IIE CELL
                </span>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-[#09090B] px-4 py-1.5 font-mono text-xs font-bold uppercase transition hover:bg-[#09090B] hover:text-white"
              >
                Close <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mx-auto w-full max-w-4xl py-8">
              <ul className="divide-y divide-black/15">
                {MENU_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between py-5 transition hover:pl-3"
                    >
                      <div className="flex items-baseline gap-6">
                        <span className="font-mono text-sm font-bold text-[#2563EB]">
                          {item.num}
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#09090B] group-hover:text-[#2563EB] sm:text-4xl">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 text-[#52525B] transition group-hover:text-[#2563EB]" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center justify-between border-t border-black/15 pt-5 font-mono text-[11px] text-[#52525B]">
              <span>Bhoj Reddy Engineering College for Women · NAAC A Grade</span>
              <a
                href="http://www.brecw.ac.in/"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#2563EB] hover:underline"
              >
                brecw.ac.in ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

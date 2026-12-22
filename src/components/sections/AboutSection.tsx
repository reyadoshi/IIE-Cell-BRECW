"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const MANIFESTO_TOKENS: { text: string; highlight?: boolean }[] = [
  { text: "The" },
  { text: "IIE" },
  { text: "Cell" },
  { text: "Students" },
  { text: "Club" },
  { text: "connects" },
  { text: "innovation,", highlight: true },
  { text: "hands-on" },
  { text: "building" },
  { text: "and" },
  { text: "entrepreneurial" },
  { text: "thinking." },
  { text: "Its" },
  { text: "purpose" },
  { text: "is" },
  { text: "to" },
  { text: "help" },
  { text: "students" },
  { text: "turn" },
  { text: "real-world" },
  { text: "problems" },
  { text: "into" },
  { text: "working", highlight: true },
  { text: "prototypes,", highlight: true },
  { text: "viable" },
  { text: "startup" },
  { text: "concepts" },
  { text: "and" },
  { text: "entrepreneurial", highlight: true },
  { text: "ventures—with", highlight: true },
  { text: "support" },
  { text: "from" },
  { text: "peers," },
  { text: "faculty" },
  { text: "mentors" },
  { text: "and" },
  { text: "industry" },
  { text: "experts." },
];

const MEGA_STATS = [
  {
    code: "STAT.01",
    value: 18,
    label: "CORE LEADERSHIP POSITIONS // ALL DISCIPLINE REPRESENTATIVES",
  },
  {
    code: "STAT.02",
    value: 4,
    label: "WEEKS OF PURPOSEFUL ACTIVITY // MONTHLY MOMENTUM CYCLE",
  },
  {
    code: "STAT.03",
    value: 1,
    label: "SHARED VISION FOR IMPACT // STUDENT-LED VENTURE ENGINE",
  },
];

const ACTION_ROWS = [
  { num: "01.", label: "Identify a problem", tag: "[ SPOT & DEFINE ]" },
  { num: "02.", label: "Experiment with an idea", tag: "[ TEST & ITERATE ]" },
  { num: "03.", label: "Build a working prototype", tag: "[ MAKE IT REAL ]" },
  { num: "04.", label: "Explore a venture", tag: "[ LAUNCH & GROW ]" },
];

function ScrubWord({
  text,
  highlight,
  index,
  total,
  progress,
}: {
  text: string;
  highlight?: boolean;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, start + 2.5 / total);
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  if (highlight) {
    return (
      <motion.span
        style={{ opacity }}
        className="mr-[0.26em] inline-block rounded bg-[#CCFF00] px-1.5 py-0.5 font-semibold text-[#09090B]"
      >
        {text}
      </motion.span>
    );
  }

  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {text}
    </motion.span>
  );
}

function OdometerNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setDisplay(value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduced]);

  return <span ref={ref}>{inView ? display : 0}</span>;
}

export function AboutSection() {
  const manifestoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section
      id="about"
      className="relative bg-[#09090B] text-[#F7F7F5]"
    >
      {/* Top Section Header Bar */}
      <div className="mx-auto max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <span className="inline-block rounded-full bg-[#CCFF00] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#09090B] uppercase">
              01 // THE CLUB
            </span>
            <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-white/55 uppercase">
              BHOJ REDDY ENGINEERING COLLEGE FOR WOMEN · IIE CELL // 17.3524° N, 78.5042° E
            </p>
          </div>
          <span className="font-mono text-[10px] tracking-[0.14em] text-white/60 uppercase">
            STAGE // 01 · CAMPUS ENGINE [ACTIVE]
          </span>
        </div>

        {/* Display Headline */}
        <div className="pt-12 sm:pt-16">
          <h2 className="font-[family-name:var(--font-poster)] text-[clamp(3rem,8.5vw,7rem)] leading-[0.9] font-extrabold tracking-[-0.02em] text-white uppercase">
            A PLACE FOR IDEAS.
            <br />A TEAM TO MOVE
            <span className="mt-2 block font-[family-name:var(--font-serif)] text-[clamp(2.8rem,7.8vw,6.4rem)] font-normal lowercase italic text-[#2563EB]">
              them forward.
            </span>
          </h2>
        </div>

        {/* Scroll-Scrubbed Word-by-Word Manifesto */}
        <div ref={manifestoRef} className="mt-12 max-w-5xl pb-16 sm:mt-16 sm:pb-24">
          <p className="text-2xl leading-[1.35] font-medium tracking-[-0.015em] text-white md:text-4xl">
            {MANIFESTO_TOKENS.map((token, idx) => (
              <ScrubWord
                key={`${token.text}-${idx}`}
                text={token.text}
                highlight={token.highlight}
                index={idx}
                total={MANIFESTO_TOKENS.length}
                progress={scrollYProgress}
              />
            ))}
          </p>
        </div>
      </div>

      {/* Mega Odometer Stats 3-Column Grid */}
      <div className="border-y border-white/15">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 divide-y divide-white/15 md:grid-cols-3 md:divide-x md:divide-y-0">
          {MEGA_STATS.map((stat) => {
            const isRolesStat = stat.value === 18;
            const Wrapper = isRolesStat ? "a" : "div";
            return (
              <Wrapper
                key={stat.code}
                {...(isRolesStat ? { href: "#roles" } : {})}
                className={`group relative flex flex-col justify-between p-6 transition-colors duration-300 hover:bg-white/[0.03] sm:p-8 ${
                  isRolesStat ? "cursor-pointer" : ""
                }`}
              >
                {/* Subtle Corner Crosshairs */}
                <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-white/40">
                  <span>+</span>
                  <span>
                    {stat.code}
                    {isRolesStat ? " · VIEW ROSTER ↘" : ""}
                  </span>
                </div>

                <div className="my-6 font-[family-name:var(--font-poster)] text-6xl leading-none font-extrabold text-white transition-all duration-300 group-hover:text-[#CCFF00] group-hover:drop-shadow-[0_0_24px_rgba(204,255,0,0.35)] md:text-7xl">
                  <OdometerNumber value={stat.value} />
                </div>

                <div className="flex items-end justify-between gap-4">
                  <p className="max-w-[240px] font-mono text-[10px] leading-relaxed tracking-wider text-white/60 uppercase">
                    {stat.label}
                  </p>
                  <span className="font-mono text-xs text-white/40">+</span>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>

      {/* Interactive Action Strips (Compact & cleared above Section 02 overlap) */}
      <div className="mx-auto max-w-[1400px] divide-y divide-white/15 border-b border-white/15 pb-14">
        {ACTION_ROWS.map((row) => (
          <a
            key={row.num}
            href="#journey"
            className="group flex items-center justify-between px-5 py-4 transition-colors duration-200 hover:bg-[#CCFF00] hover:text-[#09090B] sm:px-8 sm:py-4"
          >
            <div className="flex items-center gap-4 transition-transform duration-200 group-hover:translate-x-2.5 sm:gap-5">
              <span className="font-mono text-xs font-bold text-white/50 group-hover:text-[#09090B]">
                {row.num}
              </span>
              <span className="font-[family-name:var(--font-display)] text-base font-semibold tracking-tight sm:text-lg">
                {row.label}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden font-mono text-[10px] font-bold tracking-wider uppercase opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:inline">
                {row.tag}
              </span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

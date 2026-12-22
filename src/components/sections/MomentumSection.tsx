"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";

const SPRINT_WEEKS = [
  {
    id: "week-01",
    label: "WEEK 01",
    headline: "SHARE A SPARK.",
    focus: "WEEK 01 FOCUS",
    takeaway: "[ TAKEAWAY // A CLEARLY DEFINED PROBLEM ]",
    description:
      "Meet the team, pinpoint the core problem, frame the solution hypothesis, and form your sprint pod.",
  },
  {
    id: "week-02",
    label: "WEEK 02",
    headline: "MEET A MINDSET.",
    focus: "WEEK 02 FOCUS",
    takeaway: "[ TAKEAWAY // INSIGHTS TO SHAPE YOUR IDEA ]",
    description:
      "Interactive sessions with entrepreneurs, builders, and industry mentors to validate your approach.",
  },
  {
    id: "week-03",
    label: "WEEK 03",
    headline: "MAKE A FIRST VERSION.",
    focus: "WEEK 03 FOCUS",
    takeaway: "[ TAKEAWAY // SOMETHING TO TEST & IMPROVE ]",
    description:
      "Hands-on prototype sprints, UI/UX wireframes, or business model validation.",
  },
  {
    id: "week-04",
    label: "WEEK 04",
    headline: "PITCH THE PROGRESS.",
    focus: "WEEK 04 FOCUS",
    takeaway: "[ TAKEAWAY // FEEDBACK & A CLEAR ACTION ]",
    description:
      "Demo day presentations, peer critique, and roadmap planning for the next cycle.",
  },
];

export function MomentumSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      SPRINT_WEEKS.length - 1,
      Math.max(0, Math.floor(latest * SPRINT_WEEKS.length))
    );
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  const activeWeek = SPRINT_WEEKS[activeIndex];

  return (
    <section
      id="calendar"
      ref={containerRef}
      style={{ height: "240vh" }}
      className="relative border-b border-[#09090B] bg-[#F3F4F6] text-[#09090B]"
    >
      <div
        className="sticky top-0 flex min-h-screen flex-col justify-between"
        style={{
          backgroundImage:
            "radial-gradient(rgba(9, 9, 11, 0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      >
        {/* Top Sub-header Bar */}
        <div className="border-b border-[#09090B] bg-[#F3F4F6] px-5 py-3.5 sm:px-8">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between font-mono text-[11px] font-semibold tracking-[0.12em] text-[#09090B] uppercase">
            <span>[ 04 // A MONTH OF MOMENTUM ] — THE 4-WEEK SPRINT CYCLE</span>
            <span className="hidden text-[#52525B] sm:inline">
              SCROLL TO ADVANCE WEEKS
            </span>
          </div>
        </div>

        {/* 2-Column Split Grid */}
        <div className="mx-auto grid w-full max-w-[1400px] flex-1 lg:grid-cols-12">
          {/* Left Column: Interactive Selector + Teenage Engineering Rotary Dial */}
          <div className="flex items-center justify-between gap-6 border-b border-[#09090B] px-5 py-12 sm:px-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:py-16">
            <div className="relative flex flex-col gap-5 pl-6">
              {/* Vertical Hairline */}
              <div
                aria-hidden="true"
                className="absolute bottom-3 left-[7px] top-3 w-px bg-[#09090B]/30"
              />

              {SPRINT_WEEKS.map((week, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={week.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group relative flex items-center gap-3 text-left"
                  >
                    <span
                      className={`absolute -left-6 h-3.5 w-3.5 rounded-full border border-[#09090B] transition-colors ${
                        isActive
                          ? "bg-[#CCFF00]"
                          : "bg-white group-hover:bg-zinc-200"
                      }`}
                    />
                    {isActive ? (
                      <span className="flex items-center gap-3">
                        <span className="bg-[#CCFF00] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#09090B]">
                          [ {week.label} ]
                        </span>
                        <span className="hidden font-mono text-[10px] tracking-wider text-[#52525B] sm:inline">
                          CYCLE // 28-DAY SPRINT
                        </span>
                      </span>
                    ) : (
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#52525B] group-hover:text-[#09090B]">
                        {week.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Rotary Dial Graphic */}
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center sm:h-28 sm:w-28">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="absolute h-full w-px"
                  style={{ transform: `rotate(${i * 30}deg)` }}
                >
                  <span className="block h-1.5 w-px bg-[#09090B]/45" />
                </span>
              ))}

              <motion.div
                animate={{ rotate: activeIndex * 90 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="relative flex h-16 w-16 items-center justify-center rounded-full border-[1.5px] border-[#09090B] bg-white shadow-sm sm:h-18 sm:w-18"
              >
                <span className="absolute top-1.5 h-3.5 w-[2px] bg-[#09090B]" />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Dynamic Content Stage */}
          <div className="flex items-center px-5 py-12 sm:px-10 lg:col-span-7 lg:py-16">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeWeek.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="w-full"
              >
                <h2 className="font-[family-name:var(--font-poster)] text-[clamp(2.8rem,6vw,4.8rem)] leading-[0.9] font-extrabold tracking-[-0.02em] text-[#09090B] uppercase">
                  {activeWeek.headline}
                  <br />
                  {activeWeek.focus}
                </h2>

                <span className="mt-5 inline-block rounded-full bg-[#CCFF00] px-3.5 py-1 font-mono text-[10.5px] font-bold tracking-wider text-[#09090B] uppercase">
                  {activeWeek.takeaway}
                </span>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#52525B] sm:text-base">
                  {activeWeek.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

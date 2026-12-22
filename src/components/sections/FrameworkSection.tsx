"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const CHARTER_RULES = [
  {
    num: "01",
    title: "MEMBERSHIP & ROLES",
    content:
      "Open to all BRECW branches (CSE, IT, ECE, EEE, CSM). Regular contribution is required.",
  },
  {
    num: "02",
    title: "SELECTION & ROTATION",
    content:
      "Open call for positions based on interest, initiative, and peer nomination.",
  },
  {
    num: "03",
    title: "MEETINGS & MILESTONES",
    content: "Weekly status syncs and active project reviews.",
  },
  {
    num: "04",
    title: "BUDGETS & RESOURCES",
    content:
      "Transparent allocation for prototyping and event execution.",
  },
  {
    num: "05",
    title: "MENTORSHIP & IP",
    content:
      "Ethical mentorship guidelines and student intellectual property protection.",
  },
  {
    num: "06",
    title: "DOCUMENTATION & OPEN SOURCE",
    content:
      "Shared project logs, handover notes, and open knowledge repositories.",
  },
  {
    num: "07",
    title: "CONDUCT & INTEGRITY",
    content:
      "Inclusive collaboration, mutual respect, and accountability across all teams.",
  },
];

export function FrameworkSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="framework"
      className="border-b border-white/15 bg-[#09090B] text-[#F7F7F5]"
    >
      {/* Top Sub-header Bar */}
      <div className="border-b border-white/15 bg-[#09090B] px-5 py-3.5 sm:px-8">
        <div className="mx-auto max-w-[1400px] font-mono text-[11px] font-semibold tracking-[0.12em] text-white/80 uppercase">
          [ 05 // OPERATING FRAMEWORK ] — 7 CHARTER RULES
        </div>
      </div>

      {/* Full-Width Numbered Accordion */}
      <div className="mx-auto max-w-[1400px] divide-y divide-white/15">
        {CHARTER_RULES.map((rule, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={rule.num}
              className={`bg-[#09090B] transition-all duration-200 ${
                isOpen
                  ? "border-l-[6px] border-l-[#CCFF00] bg-[#141416]"
                  : "border-l-[6px] border-l-transparent hover:bg-white/[0.02]"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-8"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-[family-name:var(--font-poster)] text-xl font-extrabold tracking-tight text-white uppercase sm:text-2xl">
                    {rule.num} // {rule.title}
                  </span>
                  {isOpen && (
                    <span className="hidden text-sm text-white/70 md:inline">
                      — {rule.content}
                    </span>
                  )}
                </div>

                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-white/80 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#CCFF00]" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden md:hidden"
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-white/70">
                      {rule.content}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

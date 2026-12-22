"use client";

import { useState } from "react";

const PIPELINE_CARDS = [
  {
    num: "01.",
    title: "Spot & submit",
    description:
      "Identify everyday problems on campus or beyond. Submit your spark in under 60 seconds.",
  },
  {
    num: "02.",
    title: "Explore & screen",
    description:
      "Evaluate feasibility, initial scope, and student interest with peer builders.",
  },
  {
    num: "03.",
    title: "Meet a mentor",
    description:
      "Connect directly with faculty mentors, alumni, and industry experts for clear direction.",
  },
  {
    num: "04.",
    title: "Build & test",
    description:
      "Create a working prototype. Gather feedback from real student users and improve it.",
  },
  {
    num: "05.",
    title: "Pitch & incubate",
    description:
      "Present to reviewers for incubation, mentorship, and ecosystem support.",
  },
];

export function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="journey"
      className="border-b border-white/15 bg-[#09090B] text-[#F7F7F5]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      {/* Top Sub-header Bar */}
      <div className="border-b border-white/15 bg-[#09090B] px-5 py-3.5 sm:px-8">
        <div className="mx-auto max-w-[1400px] font-mono text-[11px] font-semibold tracking-[0.12em] text-white/80 uppercase">
          [ 03 // FROM SPARK TO STARTUP ] — THE 5-STAGE PIPELINE
        </div>
      </div>

      {/* 2-Column Split Layout */}
      <div className="mx-auto grid max-w-[1400px] lg:grid-cols-12">
        {/* Left Column (Sticky) */}
        <div className="border-b border-white/15 px-5 py-12 sm:px-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:py-16">
          <div className="lg:sticky lg:top-24">
            <h2 className="font-[family-name:var(--font-poster)] text-[clamp(3rem,6.5vw,5.2rem)] leading-[0.9] font-extrabold tracking-[-0.02em] text-white uppercase">
              YOUR IDEA
              <br />
              DESERVES
              <span className="mt-1 block font-[family-name:var(--font-serif)] text-[clamp(2.8rem,6vw,4.8rem)] font-normal lowercase italic text-[#2563EB]">
                a next step.
              </span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              A structured, friction-free pipeline designed to turn casual
              campus observations into tangible prototypes.
            </p>
          </div>
        </div>

        {/* Right Column (Sticky Stacking Folder Cards) */}
        <div className="relative px-5 py-12 sm:px-10 lg:col-span-7 lg:py-16">
          <div className="relative space-y-6">
            {PIPELINE_CARDS.map((card, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={card.num}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  style={{ top: `${112 + idx * 20}px` }}
                  className="sticky cursor-pointer"
                >
                  {/* Notched Folder Tab */}
                  <div
                    className={`ml-0.5 flex h-4 w-40 items-center rounded-t-lg border-x-[1.5px] border-t-[1.5px] px-3 ${
                      isActive
                        ? "border-[#CCFF00] bg-[#CCFF00]"
                        : "border-white/25 bg-[#18181B]"
                    }`}
                  />
                  {/* Card Body */}
                  <div
                    className={`relative overflow-hidden rounded-b-xl rounded-tr-xl border-[1.5px] bg-[#141416] p-6 shadow-lg transition-colors sm:p-7 ${
                      isActive ? "border-[#CCFF00]" : "border-white/25"
                    }`}
                  >
                    {/* Volt Lime Top Accent Bar on Active Card */}
                    {isActive && (
                      <div className="absolute inset-x-0 top-0 h-1.5 bg-[#CCFF00]" />
                    )}
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-white sm:text-2xl">
                      {card.num} {card.title}
                    </h3>
                    <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/70">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

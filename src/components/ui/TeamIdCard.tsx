"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCw } from "lucide-react";
import type { ClubRole } from "@/data/clubData";

interface TeamIdCardProps {
  role: ClubRole;
}

/**
 * Interactive Awwwards-grade 3D-tilting & click-to-flip credential
 * hanging on a branded royal-blue #2563EB woven lanyard ("BRECW // IIE CELL").
 */
export function TeamIdCard({ role }: TeamIdCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 30, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({ x: -(ny - 0.5) * 12, y: (nx - 0.5) * 14 });
    setGlare({ x: nx * 100, y: ny * 100, opacity: 0.4 });
  };

  const resetTilt = () => {
    setTilt({ x: 0, y: 0 });
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <motion.div
      initial={{ y: -100, rotate: -5, opacity: 0 }}
      whileInView={{ y: 0, rotate: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 14,
      }}
      className="relative flex w-full max-w-[315px] flex-col items-center select-none"
      style={{ perspective: "1200px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      {/* Branded Royal-Blue #2563EB Woven Lanyard Strap + Metal Clip */}
      <div className="pointer-events-none relative z-10 flex flex-col items-center">
        <div
          className="flex h-28 w-12 flex-col items-center justify-center overflow-hidden border-x border-blue-950/30 bg-[#2563EB] py-2 shadow-inner"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 3px)",
          }}
        >
          <span className="-rotate-90 whitespace-nowrap font-mono text-[8px] font-bold tracking-[0.14em] text-white/95 uppercase">
            BRECW // IIE CELL
          </span>
        </div>
        {/* Folded Strap Loop + Metal Clasp */}
        <div className="h-2.5 w-12 border-t border-blue-950/30 bg-[#1D4ED8]" />
        <div className="-mt-0.5 h-3.5 w-8 rounded-sm border border-zinc-400 bg-gradient-to-b from-zinc-200 via-zinc-300 to-zinc-400 shadow-sm" />
      </div>

      {/* Clear Polycarbonate Protective Sleeve + 3D Flip Card */}
      <div
        role="button"
        tabIndex={0}
        aria-label={`${role.title} — ${role.holderName} ID Card. Click to flip`}
        onClick={() => setFlipped((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((v) => !v);
          }
        }}
        className="relative -mt-1 h-[395px] w-full cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y + (flipped ? 180 : 0)}deg)`,
        }}
      >
        {/* FRONT SIDE */}
        <div
          className="absolute inset-0 rounded-[22px] border border-black/15 bg-gradient-to-b from-white/80 to-white/45 p-2.5 shadow-[0_22px_50px_rgba(9,9,11,0.12)] backdrop-blur-sm"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Sleeve Slot Punch */}
          <div className="mx-auto mb-2 h-2 w-12 rounded-full border border-black/15 bg-[#F3F4F6]" />

          {/* Inner Printed Credential */}
          <div className="relative flex h-[calc(100%-16px)] flex-col justify-between overflow-hidden rounded-[14px] border border-black/10 bg-white px-5 py-4">
            {/* Specular Glare */}
            <div
              className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
              style={{
                opacity: glare.opacity,
                background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.85) 0%, transparent 60%)`,
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex h-full flex-col justify-between"
              >
                {/* Top Header & Role */}
                <div>
                  <p className="font-mono text-[8px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
                    BRECW // IIE CELL — BHOJ REDDY ENGINEERING COLLEGE FOR WOMEN
                  </p>

                  <h3 className="mt-2 font-[family-name:var(--font-poster)] text-[2rem] leading-[0.92] font-extrabold tracking-tight text-[#09090B] uppercase">
                    {role.title}
                  </h3>

                  <span className="mt-2 inline-block rounded-full bg-[#CCFF00] px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-[#09090B] uppercase">
                    {role.category} Council
                  </span>
                </div>

                {/* Member Name & Branch */}
                <div className="my-auto pt-2">
                  <p className="font-[family-name:var(--font-poster)] text-2xl leading-none font-extrabold tracking-tight text-[#09090B] uppercase">
                    {role.holderName}
                  </p>
                  <p className="mt-1 font-mono text-[10px] font-bold tracking-wider text-[#2563EB] uppercase">
                    {role.branch}
                  </p>
                  <p className="mt-0.5 font-mono text-[8.5px] tracking-wider text-zinc-500 uppercase">
                    COHORT 2026–27 // FOUNDING MEMBER
                  </p>
                </div>

                {/* Bottom Security Chip, Seal, QR & Barcode */}
                <div className="space-y-2.5 border-t border-zinc-100 pt-3">
                  <div className="flex items-center justify-between">
                    {/* Metallic EMV Chip */}
                    <div className="grid h-7 w-9 grid-cols-3 gap-0.5 rounded border border-zinc-400/80 bg-gradient-to-br from-zinc-100 to-zinc-300 p-1">
                      <span className="border border-zinc-400/60" />
                      <span className="border border-zinc-400/60" />
                      <span className="border border-zinc-400/60" />
                      <span className="border border-zinc-400/60" />
                      <span className="border border-zinc-400/60" />
                      <span className="border border-zinc-400/60" />
                    </div>

                    {/* Subtle Institutional Compass Seal */}
                    <svg
                      viewBox="0 0 40 40"
                      className="h-9 w-9 text-zinc-300"
                      aria-hidden="true"
                    >
                      <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                      <circle cx="20" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
                      <path d="M20 2 L20 38 M2 20 L38 20" stroke="currentColor" strokeWidth="0.8" />
                    </svg>
                  </div>

                  <div className="flex items-end justify-between gap-3">
                    {/* Crisp Mini QR */}
                    <div className="grid h-10 w-10 shrink-0 grid-cols-4 gap-0.5 border border-zinc-200 p-1">
                      {[1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1].map(
                        (fill, i) => (
                          <span
                            key={i}
                            className={fill ? "bg-[#09090B]" : "bg-transparent"}
                          />
                        )
                      )}
                    </div>

                    {/* Sharp Barcode */}
                    <div className="flex flex-1 flex-col items-end">
                      <div className="flex h-6 w-full items-end justify-end gap-[1.5px]">
                        {[2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 3, 1, 2, 1, 2, 3, 1, 2, 1, 2].map(
                          (w, idx) => (
                            <span
                              key={idx}
                              className="h-full bg-[#09090B]"
                              style={{ width: `${w}px` }}
                            />
                          )
                        )}
                      </div>
                      <span className="mt-1 font-mono text-[8px] font-bold tracking-[0.2em] text-zinc-600">
                        IIE-2026-{role.number}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* BACK SIDE */}
        <div
          className="absolute inset-0 rounded-[22px] border border-black/30 bg-[#18181B] p-2.5 shadow-[0_22px_50px_rgba(9,9,11,0.2)]"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="mx-auto mb-2 h-2 w-12 rounded-full border border-white/15 bg-[#09090B]" />

          <div className="flex h-[calc(100%-16px)] flex-col justify-between rounded-[14px] border border-white/10 bg-[#09090B] p-5 text-[#F3F4F6]">
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#CCFF00] uppercase">
                  Mandate // #{role.number}
                </span>
                <span className="font-mono text-[10px] text-white/60 uppercase">
                  {role.holderName} · {role.branch}
                </span>
              </div>

              <h3 className="mt-3.5 font-[family-name:var(--font-poster)] text-2xl font-extrabold tracking-tight text-white uppercase">
                {role.title}
              </h3>
              <p className="mt-1 font-[family-name:var(--font-serif)] text-sm italic text-[#93C5FD]">
                “{role.tagline}”
              </p>

              <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-zinc-300">
                {role.responsibilities.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CCFF00]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[9.5px] font-bold tracking-wider text-zinc-400 uppercase">
              <span>BRECW // IIE CELL</span>
              <span className="inline-flex items-center gap-1 text-[#CCFF00]">
                Front <RotateCw className="h-3 w-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

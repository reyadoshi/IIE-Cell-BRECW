"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, ArrowUpRight, RotateCw } from "lucide-react";
import { CLUB_ROLES, type RoleCategory } from "@/data/clubData";
import { TeamIdCard } from "@/components/ui/TeamIdCard";

const FILTERS: { label: string; value: "All" | RoleCategory }[] = [
  { label: "ALL", value: "All" },
  { label: "EXECUTIVE", value: "Executive" },
  { label: "FUNCTIONAL", value: "Functional" },
  { label: "SUPPORT", value: "Support" },
];

export function RolesSection() {
  const [filter, setFilter] = useState<"All" | RoleCategory>("All");
  const [activeId, setActiveId] = useState<string>(CLUB_ROLES[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.04 });

  const filteredRoles = useMemo(() => {
    if (filter === "All") return CLUB_ROLES;
    return CLUB_ROLES.filter((r) => r.category === filter);
  }, [filter]);

  // Keep active role valid when filter changes
  useEffect(() => {
    if (!filteredRoles.some((r) => r.id === activeId) && filteredRoles.length > 0) {
      setActiveId(filteredRoles[0].id);
    }
  }, [filteredRoles, activeId]);

  // Automatically step through all ID cards as the user scrolls down
  useEffect(() => {
    let raf = 0;

    const syncActiveOnScroll = () => {
      raf = 0;
      const container = sectionRef.current;
      if (!container) return;
      const rows = container.querySelectorAll<HTMLElement>("[data-role-id]");
      if (!rows.length) return;

      const targetY = window.innerHeight * 0.42;
      let closestId: string | null = null;
      let minDist = Infinity;

      rows.forEach((row) => {
        const rect = row.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < minDist) {
          minDist = dist;
          closestId = row.dataset.roleId ?? null;
        }
      });

      if (closestId) {
        setActiveId((prev) => (prev === closestId ? prev : closestId!));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(syncActiveOnScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [filteredRoles]);

  const activeRole =
    filteredRoles.find((r) => r.id === activeId) ?? filteredRoles[0] ?? CLUB_ROLES[0];

  return (
    <section
      id="roles"
      ref={sectionRef}
      className="relative z-20 -mt-6 rounded-t-[28px] border-t-2 border-[#09090B] bg-[#F3F4F6] text-[#09090B]"
    >
      {/* Top #CCFF00 Volt Lime Accent Bar (animates scaleX 0 -> 1 on enter) */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto h-1.5 w-full origin-left bg-[#CCFF00]"
      />

      <div className="mx-auto max-w-[1400px] px-5 pt-10 pb-24 sm:px-8 sm:pt-14">
        {/* Top Metadata & Filter Pills */}
        <div className="flex flex-col justify-between gap-5 border-b border-black/15 pb-6 md:flex-row md:items-center">
          <div>
            <span className="inline-block rounded-full bg-[#CCFF00] px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#09090B] uppercase">
              02 // POSITIONS &amp; LEADERSHIP
            </span>
            <p className="mt-2.5 font-mono text-[10px] tracking-[0.14em] text-[#52525B] uppercase">
              BHOJ REDDY ENGINEERING COLLEGE FOR WOMEN · IIE CELL // COHORT 2026–27
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter team positions"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((item) => {
              const isActive = filter === item.value;
              const count =
                item.value === "All"
                  ? CLUB_ROLES.length
                  : CLUB_ROLES.filter((r) => r.category === item.value).length;

              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setFilter(item.value)}
                  aria-pressed={isActive}
                  className={`relative rounded-full border px-4 py-1.5 font-mono text-[11px] font-bold tracking-wider uppercase transition-colors ${
                    isActive
                      ? "border-[#09090B] bg-[#CCFF00] text-[#09090B]"
                      : "border-[#09090B] bg-white text-[#09090B] hover:bg-zinc-100"
                  }`}
                >
                  {isActive ? `[ ${item.label} (${count}) ]` : item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Display Headline (always reveals reliably on section enter) */}
        <div className="overflow-hidden py-10 sm:py-12">
          <motion.h2
            initial={{ y: 32, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-[family-name:var(--font-poster)] text-[clamp(3rem,7.8vw,6.4rem)] leading-[0.9] font-extrabold tracking-[-0.02em] text-[#09090B] uppercase"
          >
            EVERY ROLE.
            <br />
            A REASON{" "}
            <em className="font-[family-name:var(--font-serif)] font-normal lowercase italic text-[#2563EB]">
              to lead.
            </em>
          </motion.h2>
        </div>

        {/* 2-Column Split Layout */}
        <div className="grid border-t border-black/15 lg:grid-cols-12">
          {/* Left Column: Interactive Roster List */}
          <div className="divide-y divide-black/15 border-b border-black/15 lg:col-span-7 lg:border-b-0 lg:border-r">
            {filteredRoles.map((role, idx) => {
              const isSelected = role.id === activeRole.id;
              return (
                <motion.button
                  key={role.id}
                  type="button"
                  data-role-id={role.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(idx * 0.04, 0.4),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setActiveId(role.id)}
                  onClick={() => setActiveId(role.id)}
                  onFocus={() => setActiveId(role.id)}
                  className={`flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors duration-150 sm:px-6 sm:py-5 ${
                    isSelected
                      ? "bg-[#CCFF00] text-[#09090B]"
                      : "bg-transparent text-[#09090B] hover:bg-white/70"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-[family-name:var(--font-poster)] text-lg font-extrabold tracking-tight uppercase sm:text-xl">
                      {role.number} // {role.title}
                    </div>
                    <div
                      className={`mt-0.5 font-mono text-xs ${
                        isSelected ? "font-semibold text-[#09090B]" : "text-[#52525B]"
                      }`}
                    >
                      {role.holderName} • {role.branch}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-1">
                    {isSelected ? (
                      <>
                        <ArrowRight className="h-4 w-4 text-[#09090B]" />
                        <span className="font-mono text-[9.5px] font-bold tracking-wider text-[#09090B] uppercase">
                          [ CURRENT FOCUS ]
                        </span>
                      </>
                    ) : (
                      <ArrowUpRight className="h-4 w-4 text-[#52525B]" />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Sticky Showcase Stage with ONE Interactive 3D ID Card */}
          <div className="flex flex-col items-center justify-start px-6 py-8 lg:col-span-5 lg:py-0">
            <div className="flex w-full flex-col items-center lg:sticky lg:top-6 lg:py-4">
              <TeamIdCard role={activeRole} />

              <div className="mt-4 flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[#52525B] uppercase">
                <RotateCw className="h-3.5 w-3.5" />
                <span>Drag or click to inspect credential</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

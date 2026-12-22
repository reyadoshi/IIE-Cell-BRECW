"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { RevealText } from "@/components/ui/RevealText";

export function StructureSection() {
  return (
    <section
      id="structure"
      className="mx-auto max-w-[1340px] px-6 py-24 sm:px-10 lg:py-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5"
        >
          <p className="mb-4 text-[10px] font-bold tracking-[0.2em] text-[var(--cobalt)] uppercase">
            03 / How We Connect
          </p>
          <RevealText ink="#0D0D0C" accent="#1E40AF">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[var(--ink)]">
              Shared ownership.
              <br />
              <em className="font-[family-name:var(--font-serif)] font-normal italic text-[var(--terracotta)]">
                Clear direction.
              </em>
            </h2>
          </RevealText>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Faculty guidance supports student planning and execution. The
            executive committee brings the functional teams and department
            representatives together.
          </p>
        </motion.div>

        <div className="lg:col-span-7">
          <div className="flex flex-col items-center text-center text-xs">
            {/* Node 1: Faculty Coordinator */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="w-full rounded-xl bg-[var(--ink)] px-6 py-5 text-[#F7F5F0]"
            >
              <strong className="block text-sm font-semibold">
                Faculty Coordinator
              </strong>
              <span className="mt-1 block text-[11px] text-[#F7F5F0]/70">
                Overall supervision · approvals · guidance
              </span>
            </motion.div>

            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: 0.14 }}
              className="h-5 w-px origin-top bg-[var(--line)]"
            />

            {/* Node 2: Student President / VP */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg-travertine)] px-6 py-4 font-semibold text-[var(--ink)]"
            >
              Student President{" "}
              <span className="ml-3 font-normal text-[var(--muted)]">
                ↔ Vice President
              </span>
            </motion.div>

            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: 0.26 }}
              className="h-5 w-px origin-top bg-[var(--line)]"
            />

            {/* Node 3: Secretaries & Treasurer */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              className="grid w-full grid-cols-3 gap-2.5"
            >
              {["General Secretary", "Joint Secretary", "Treasurer"].map(
                (role) => (
                  <div
                    key={role}
                    className="rounded-xl border border-[var(--line)] bg-[var(--bg-paper)] px-3 py-3.5 text-[11px] font-medium text-[var(--ink)]"
                  >
                    {role}
                  </div>
                )
              )}
            </motion.div>

            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: 0.38 }}
              className="h-5 w-px origin-top bg-[var(--line)]"
            />

            {/* Node 4: Functional Coordinators */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.42 }}
              className="w-full rounded-xl border border-[var(--cobalt)]/25 bg-[var(--bg-travertine)] px-6 py-4 text-[var(--ink)]"
            >
              <strong className="block text-xs font-semibold text-[var(--cobalt)]">
                Functional Coordinators
              </strong>
              <span className="mt-1.5 block text-[11px] leading-relaxed text-[var(--muted)]">
                Innovation · Incubation · Entrepreneurship · Events
                <br />
                Publicity · Documentation · Outreach · Competitions
              </span>
            </motion.div>

            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: 0.5 }}
              className="h-5 w-px origin-top bg-[var(--line)]"
            />

            {/* Node 5: Department Reps & Volunteers */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.54 }}
              className="w-full rounded-xl border border-dashed border-[var(--line)] px-6 py-3.5 text-[11px] font-medium text-[var(--muted)]"
            >
              Department Representatives &amp; Student Volunteers
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

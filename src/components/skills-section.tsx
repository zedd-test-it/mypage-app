"use client";

import { motion } from "framer-motion";
import { Brain, Rocket, TrendingUp } from "lucide-react";
import { competencies, fundingMilestones } from "@/lib/data";

const iconMap = { Brain, Rocket, TrendingUp } as const;

export function SkillsSection() {
  return (
    <section id="track-record" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="mb-3 font-mono text-sm text-accent">// Track Record</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            핵심 역량
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {competencies.map((comp, i) => {
            const Icon =
              iconMap[comp.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={comp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:shadow-[var(--shadow-lg)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon size={24} />
                </div>
                <h3 className="mb-2 text-lg font-bold text-foreground">
                  {comp.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-foreground-secondary">
                  {comp.description}
                </p>
                <ul className="space-y-2">
                  {comp.highlights.map((h, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-sm text-foreground-secondary"
                    >
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Funding Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-20"
        >
          <h3 className="mb-8 text-xl font-bold text-foreground">
            OpenAI 투자 유치 현황
          </h3>
          <div className="relative">
            <div className="absolute left-[88px] top-0 bottom-0 w-px bg-border hidden sm:block" />
            <div className="space-y-4">
              {fundingMilestones.map((milestone, i) => (
                <motion.div
                  key={`${milestone.date}-${milestone.event}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: 0.05 * i }}
                  className="group flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0 rounded-lg p-3 transition-colors hover:bg-card"
                >
                  <span className="w-[76px] flex-shrink-0 font-mono text-sm font-medium text-accent">
                    {milestone.date}
                  </span>
                  <span className="hidden sm:block mx-3 h-2.5 w-2.5 flex-shrink-0 rounded-full border-2 border-accent bg-background group-hover:bg-accent transition-colors" />
                  <span className="flex-1 text-sm font-medium text-foreground">
                    {milestone.event}
                  </span>
                  {milestone.amount && (
                    <span className="rounded-md bg-accent/10 px-3 py-1 font-mono text-sm font-semibold text-accent">
                      {milestone.amount}
                    </span>
                  )}
                  {milestone.valuation && (
                    <span className="ml-0 sm:ml-3 text-sm text-foreground-secondary">
                      밸류에이션{" "}
                      <span className="font-semibold text-foreground">
                        {milestone.valuation}
                      </span>
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

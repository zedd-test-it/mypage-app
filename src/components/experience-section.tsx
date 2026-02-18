"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experiences } from "@/lib/data";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-background-secondary md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="mb-3 font-mono text-sm text-accent">// Experience</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            경력 사항
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-px" />

          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className={`relative mb-12 last:mb-0 pl-10 md:pl-0 md:w-1/2 ${
                  isLeft
                    ? "md:pr-12 md:text-right"
                    : "md:pl-12 md:ml-auto"
                }`}
              >
                {/* Timeline dot */}
                <div
                  className={`absolute top-1 left-0 md:left-auto flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-accent bg-background ${
                    isLeft ? "md:right-0 md:left-auto md:translate-x-1/2" : "md:left-0 md:-translate-x-1/2"
                  }`}
                >
                  <Briefcase size={14} className="text-accent" />
                </div>

                {/* Card */}
                <div className="rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/30 hover:shadow-[var(--shadow-lg)]">
                  <span className="mb-2 inline-block font-mono text-xs text-accent">
                    {exp.period}
                  </span>
                  <h3 className="mb-1 text-lg font-bold text-foreground">
                    {exp.company}
                  </h3>
                  <p className="mb-4 text-sm font-medium text-foreground-secondary">
                    {exp.role}
                  </p>
                  <ul
                    className={`space-y-2 ${isLeft ? "md:text-left" : ""}`}
                  >
                    {exp.achievements.map((achievement, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-foreground-secondary"
                      >
                        <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-accent" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

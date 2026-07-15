"use client";

import { motion } from "framer-motion";
import { Reveal } from "./ui/Reveal";
import { projects } from "@/lib/data";

export function Projects() {
  return (
    <section id="projects" className="py-28 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <Reveal>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4">Featured Projects</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">Internship work, in depth</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-muted max-w-2xl mb-14">
            Each project below is drawn directly from verifiable work completed during the
            ProcMart and Outlook Group internships.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass rounded-2xl p-7 h-full border border-transparent hover:border-accent/40"
              >
                <h3 className="text-lg font-semibold mb-4">{p.title}</h3>

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-accent text-xs uppercase tracking-wide mb-1">Challenge</p>
                    <p className="text-muted leading-relaxed">{p.challenge}</p>
                  </div>
                  <div>
                    <p className="text-accent text-xs uppercase tracking-wide mb-1">Approach</p>
                    <p className="text-muted leading-relaxed">{p.approach}</p>
                  </div>
                  <div>
                    <p className="text-accent text-xs uppercase tracking-wide mb-1">Outcome</p>
                    <p className="text-muted leading-relaxed">{p.outcome}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-5 pt-5 border-t border-border">
                  {p.tools.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full bg-white/5 text-muted border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

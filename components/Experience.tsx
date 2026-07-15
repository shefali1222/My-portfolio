"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Building2 } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { experience } from "@/lib/data";

export function Experience() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="experience" className="py-28 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <Reveal>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4">Experience</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-semibold mb-14">Where the work happened</h2>
        </Reveal>

        <div className="space-y-5">
          {experience.map((exp, i) => {
            const isOpen = open === i;
            const panelId = `experience-panel-${i}`;
            return (
              <Reveal key={exp.company} delay={i * 0.08}>
                <div className="glass rounded-2xl overflow-hidden border border-transparent hover:border-accent/30 transition-colors">
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                        <Building2 size={20} className="text-accent" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{exp.company}</h3>
                        <p className="text-sm text-muted">{exp.role}</p>
                        <p className="text-xs text-muted mt-0.5">{exp.meta}</p>
                      </div>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      aria-hidden="true"
                    >
                      <ChevronDown size={18} className="text-muted" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-label={`${exp.company} details`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 grid md:grid-cols-3 gap-6">
                          {exp.groups.map((g) => (
                            <div key={g.title}>
                              <h4 className="text-sm font-semibold text-accent mb-3">{g.title}</h4>
                              <ul className="space-y-2">
                                {g.points.map((pt, idx) => (
                                  <li key={idx} className="text-sm text-muted leading-relaxed pl-4 relative">
                                    <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-accent2" aria-hidden="true" />
                                    {pt}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

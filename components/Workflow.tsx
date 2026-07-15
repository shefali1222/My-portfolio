"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { workflow } from "@/lib/data";

export function Workflow() {
  return (
    <section id="workflow" className="py-28 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <Reveal>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4">
            Procurement Research Workflow
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            A generalized, non-confidential view
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-muted max-w-2xl mb-16">
            The research-to-presentation workflow applied to category and vendor research at
            ProcMart.
          </p>
        </Reveal>

        <div className="flex flex-col md:flex-row items-stretch gap-3">
          {workflow.map((w, i) => (
            <Reveal key={w.step} delay={i * 0.08} className="flex-1 flex items-center">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass rounded-2xl p-6 w-full h-full border border-transparent hover:border-accent/40"
              >
                <span className="text-xs text-accent font-mono">{w.step}</span>
                <h3 className="text-lg font-semibold mt-2 mb-2">{w.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{w.desc}</p>
              </motion.div>
              {i < workflow.length - 1 && (
                <ArrowRight className="hidden md:block text-muted/40 shrink-0 mx-2" size={18} aria-hidden="true" />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

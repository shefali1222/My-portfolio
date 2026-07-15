"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { whyHireMe } from "@/lib/data";

export function WhyHireMe() {
  return (
    <section className="py-28 border-t border-border bg-card/40">
      <div className="max-w-content mx-auto px-6">
        <Reveal>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4">For Recruiters</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-semibold mb-14">Why hire me</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyHireMe.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="flex gap-4 p-6 rounded-2xl glass h-full border border-transparent hover:border-accent/40"
              >
                <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={20} aria-hidden="true" />
                <div>
                  <h3 className="font-semibold mb-1.5">{w.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{w.desc}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

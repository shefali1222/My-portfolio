"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { certifications } from "@/lib/data";

export function Certifications() {
  return (
    <section className="py-28 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <Reveal>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4">Certifications</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-semibold mb-14">Formal recognition</h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass rounded-2xl p-6 h-full border border-transparent hover:border-accent/40"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent/20 to-accent2/20 flex items-center justify-center mb-5">
                  <Award size={20} className="text-accent" aria-hidden="true" />
                </div>
                <h3 className="font-semibold leading-snug mb-2">{c.title}</h3>
                <p className="text-sm text-muted mb-1">{c.issuer}</p>
                <p className="text-xs text-muted">{c.date}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

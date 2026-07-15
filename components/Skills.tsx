"use client";

import { motion } from "framer-motion";
import { BarChart3, Database, FileText, Settings2, Users, LucideIcon } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { skillGroups } from "@/lib/data";

const ICONS: Record<string, LucideIcon> = {
  BarChart3,
  Database,
  FileText,
  Workflow: Settings2,
  Users,
};

export function Skills() {
  return (
    <section id="skills" className="py-28 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <Reveal>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4">Skills</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-semibold mb-14">Tools & capabilities</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((g, i) => {
            const Icon = ICONS[g.icon] ?? BarChart3;
            return (
              <Reveal key={g.title} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glass rounded-2xl p-6 h-full border border-transparent hover:border-accent/40"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent/20 to-accent2/20 flex items-center justify-center mb-5">
                    <Icon size={20} className="text-accent" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold mb-4">{g.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {g.skills.map((s) => (
                      <span
                        key={s}
                        className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-muted border border-border"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

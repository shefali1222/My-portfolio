"use client";

import { Reveal } from "./ui/Reveal";
import { Counter } from "./ui/Counter";
import { highlights } from "@/lib/data";
import { BadgeCheck } from "lucide-react";

export function Highlights() {
  return (
    <section className="py-24 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.08}>
              <div className="glass rounded-2xl p-6 h-full hover:border-accent/40 border border-transparent transition-colors">
                <div className="text-3xl md:text-4xl font-semibold text-gradient-accent mb-2">
                  {h.isBadge ? (
                    <span className="inline-flex items-center gap-2 text-2xl">
                      <BadgeCheck className="text-accent" size={28} aria-hidden="true" />
                      Power BI
                    </span>
                  ) : (
                    <Counter value={h.value as number} suffix={h.suffix} />
                  )}
                </div>
                <p className="text-sm text-muted leading-snug">{h.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

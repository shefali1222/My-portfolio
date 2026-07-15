"use client";

import { Reveal } from "./ui/Reveal";
import { timeline } from "@/lib/data";

export function CareerTimeline() {
  return (
    <section className="py-28 border-t border-border">
      <div className="max-w-content mx-auto px-6">
        <Reveal>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4">Career Journey</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-3xl md:text-4xl font-semibold mb-16">
            From business operations to procurement
          </h2>
        </Reveal>

        <div className="relative">
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
          <div className="space-y-14">
            {timeline.map((t, i) => (
              <Reveal key={t.org} delay={i * 0.06}>
                <div
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                    i % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="absolute left-[9px] md:left-1/2 top-1.5 w-3.5 h-3.5 rounded-full bg-accent md:-translate-x-1/2 ring-4 ring-canvas" />
                  <div className="pl-10 md:pl-0 md:w-1/2" />
                  <div
                    className={`pl-10 md:pl-0 md:w-1/2 ${
                      i % 2 === 1 ? "md:pr-14 md:text-right" : "md:pl-14"
                    }`}
                  >
                    <div className="glass rounded-2xl p-6 hover:border-accent/40 border border-transparent transition-colors">
                      <p className="text-xs text-accent uppercase tracking-wide mb-1">{t.date}</p>
                      <h3 className="text-lg font-semibold">{t.org}</h3>
                      <p className="text-sm text-muted mb-1">{t.role}</p>
                      <p className="text-xs text-muted mb-3">{t.programme}</p>
                      <p className="text-sm text-muted leading-relaxed">{t.summary}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

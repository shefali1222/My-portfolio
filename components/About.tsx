"use client";

import Image from "next/image";
import { Reveal } from "./ui/Reveal";
import { about, profile } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="py-28 border-t border-border">
      <div className="max-w-content mx-auto px-6 grid md:grid-cols-[280px_1fr] gap-14 items-start">
        <Reveal>
          <div className="w-56 h-56 rounded-2xl overflow-hidden glass">
            <Image
              src="/headshot.jpg"
              alt={profile.name}
              width={224}
              height={224}
              priority
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4">About</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-3xl md:text-4xl font-semibold mb-8 leading-snug">
              Executive introduction
            </h2>
          </Reveal>
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.05}>
              <p className="text-muted leading-relaxed mb-5 text-[15px] md:text-base">{p}</p>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm">
              <div>
                <p className="text-muted">Education</p>
                <p className="text-white">
                  {profile.education.degree} · {profile.education.school}
                </p>
              </div>
              <div>
                <p className="text-muted">Cohort</p>
                <p className="text-white">{profile.education.cohort}</p>
              </div>
              <div>
                <p className="text-muted">Location</p>
                <p className="text-white">{profile.location}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

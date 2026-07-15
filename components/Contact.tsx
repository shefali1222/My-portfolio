"use client";

import { Mail, Phone, Linkedin, Download, MapPin } from "lucide-react";
import { Reveal } from "./ui/Reveal";
import { profile, resumeFile } from "@/lib/data";

export function Contact() {
  return (
    <section id="contact" className="py-28 border-t border-border">
      <div className="max-w-content mx-auto px-6 text-center">
        <Reveal>
          <p className="text-accent text-sm tracking-[0.2em] uppercase mb-4">Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-gradient">
            Let&apos;s work together
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-muted max-w-xl mx-auto mb-12">
            Open to Procurement Analyst, Category Executive, and Business Operations Analyst
            roles across Delhi NCR, Bangalore, and Kolkata.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-accent hover:text-white transition-colors"
            >
              <Mail size={16} aria-hidden="true" /> Email Me
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm hover:border-accent hover:text-accent transition-colors"
            >
              <Linkedin size={16} aria-hidden="true" /> LinkedIn
            </a>
            <a
              href={resumeFile}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm hover:border-accent hover:text-accent transition-colors"
            >
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <Phone size={14} aria-hidden="true" /> {profile.phone}
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail size={14} aria-hidden="true" /> {profile.email}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} aria-hidden="true" /> {profile.location}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

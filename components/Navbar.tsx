"use client";

import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";
import { Linkedin } from "lucide-react";
import { profile, resumeFile } from "@/lib/data";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#workflow", label: "Workflow" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <motion.div
        className="h-[2px] bg-gradient-to-r from-accent to-accent2 origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      <nav className="max-w-content mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#hero" className="font-semibold tracking-tight">
          {profile.name}
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm text-muted">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-border hover:border-accent hover:text-accent transition-colors"
          >
            <Linkedin size={16} aria-hidden="true" />
          </a>
          <a
            href={resumeFile}
            download
            className="text-sm px-4 py-2 rounded-full border border-border hover:border-accent hover:text-accent transition-colors"
          >
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}

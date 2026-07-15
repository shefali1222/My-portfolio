"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Download, Linkedin, Mail } from "lucide-react";
import { profile, resumeFile } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const item = {
  hidden: { y: 24 },
  show: { y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-grid-fade overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 opacity-[0.03]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-content mx-auto px-6 py-32 w-full"
        style={{ opacity: 1 }}
      >
        <motion.div variants={item} className="flex items-center gap-4 mb-6" style={{ opacity: 1 }}>
          <div className="w-14 h-14 rounded-full overflow-hidden glass shrink-0">
            <Image
              src="/headshot.jpg"
              alt={profile.name}
              width={56}
              height={56}
              priority
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-accent text-sm tracking-[0.2em] uppercase">Hi, I&apos;m</p>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.05] text-gradient mb-6"
          style={{ opacity: 1 }}
        >
          {profile.name}
        </motion.h1>

        <motion.div variants={item} className="flex flex-wrap gap-3 mb-8" style={{ opacity: 1 }}>
          {profile.roles.map((r) => (
            <span
              key={r}
              className="text-sm md:text-base px-4 py-1.5 rounded-full border border-border text-muted"
            >
              {r}
            </span>
          ))}
        </motion.div>

        <motion.p variants={item} className="max-w-xl text-lg text-muted mb-10 leading-relaxed" style={{ opacity: 1 }}>
          {profile.oneLiner}
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap items-center gap-4" style={{ opacity: 1 }}>
          <a
            href={resumeFile}
            download
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-sm font-medium hover:bg-accent hover:text-white transition-colors"
          >
            <Download size={16} aria-hidden="true" />
            Download Resume
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm hover:border-accent hover:text-accent transition-colors"
          >
            <Linkedin size={16} aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm hover:border-accent hover:text-accent transition-colors"
          >
            <Mail size={16} aria-hidden="true" />
            Contact
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted hover:text-white transition-colors"
      >
        <ArrowDown size={20} aria-hidden="true" />
      </motion.a>
    </section>
  );
}

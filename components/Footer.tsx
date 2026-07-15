"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { profile } from "@/lib/data";

export function Footer() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (v) => setVisible(v > 0.05));

  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-content mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built as an executive career portfolio.
        </p>
        <p>{profile.roles.join(" · ")}</p>
      </div>

      <motion.a
        href="#hero"
        aria-hidden={!visible}
        tabIndex={visible ? 0 : -1}
        className="fixed bottom-6 right-6 w-11 h-11 rounded-full glass flex items-center justify-center hover:border-accent/50 border border-transparent transition-colors z-40"
        style={{ opacity, pointerEvents: visible ? "auto" : "none" }}
        aria-label="Back to top"
      >
        <ArrowUp size={16} aria-hidden="true" />
      </motion.a>
    </footer>
  );
}

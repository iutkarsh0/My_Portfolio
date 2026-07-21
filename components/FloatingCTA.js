"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/**
 * A quiet, persistent conversion nudge — appears once the visitor has
 * scrolled past the hero, disappears again near the contact section
 * (where the real form is already on screen).
 */
export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = window.innerHeight * 0.9;
      const contactEl = document.getElementById("contact");
      const contactTop = contactEl
        ? contactEl.getBoundingClientRect().top + window.scrollY
        : Infinity;

      const pastHero = window.scrollY > heroHeight;
      const beforeContact = window.scrollY < contactTop - 200;

      setVisible(pastHero && beforeContact);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#contact"
          data-cursor-hover
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-signal text-ink pl-5 pr-4 py-3 font-medium text-sm shadow-lg shadow-black/20 hover:brightness-110 transition"
        >
          Start a Project
          <ArrowUpRight size={16} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

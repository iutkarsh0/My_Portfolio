"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { site, nav } from "@/data/content";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 z-50 top-0 sm:top-9 transition-all duration-300 ${
        scrolled
          ? "bg-paper/85 dark:bg-ink/85 backdrop-blur-md border-b border-black/[0.06] dark:border-white/[0.08]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="container-page flex items-center justify-between h-16">
        <a
          href="#top"
          className="font-display font-semibold text-lg tracking-tight"
        >
          {site.name}
          <span className="text-signal">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 font-mono text-[13px] tracking-wide text-paper2 dark:text-ink2">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-signal transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <a
            href="#contact"
            className="rounded-full bg-signal text-ink px-5 py-2 text-sm font-medium hover:brightness-110 active:brightness-95 transition"
          >
            Start a Project
          </a>
        </div>

        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="h-9 w-9 flex items-center justify-center rounded-full border border-black/10 dark:border-white/10"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-paper dark:bg-ink border-b border-black/[0.06] dark:border-white/[0.08]"
          >
            <div className="container-page flex flex-col gap-1 py-4 font-mono text-sm">
              {nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-3 border-b border-black/[0.05] dark:border-white/[0.06] last:border-none"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-4 rounded-full bg-signal text-ink px-5 py-3 text-center font-medium"
              >
                Start a Project
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

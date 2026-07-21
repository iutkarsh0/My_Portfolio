"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-paper dark:bg-panel-dark border border-black/10 dark:border-white/10 shadow-2xl"
          >
            <div
              className="h-32 sm:h-40 relative"
              style={{
                background: `linear-gradient(135deg, ${project.accent[0]}, ${project.accent[1]})`,
              }}
            >
              <div className="absolute inset-0 bg-grid-dark bg-grid opacity-20" />
              <button
                onClick={onClose}
                aria-label="Close case study"
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/25 backdrop-blur flex items-center justify-center text-white hover:bg-black/40 transition-colors"
              >
                <X size={17} />
              </button>
              <span className="absolute bottom-4 left-6 font-mono text-[11px] tracking-wide text-white/90 bg-black/20 backdrop-blur px-2.5 py-1 rounded-full">
                {project.category}
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <h3 className="font-display font-semibold text-2xl">{project.title}</h3>

              <div className="mt-6 grid sm:grid-cols-2 gap-6">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wide text-wireDeep dark:text-wire mb-2">
                    Problem
                  </div>
                  <p className="text-sm leading-relaxed text-paper2 dark:text-ink2">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wide text-wireDeep dark:text-wire mb-2">
                    Solution
                  </div>
                  <p className="text-sm leading-relaxed text-paper2 dark:text-ink2">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="font-mono text-[11px] uppercase tracking-wide text-wireDeep dark:text-wire mb-2">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-full bg-black/[0.05] dark:bg-white/[0.07]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="font-mono text-[11px] uppercase tracking-wide text-wireDeep dark:text-wire mb-2">
                  Results
                </div>
                <ul className="space-y-2">
                  {project.results.map((r) => (
                    <li key={r} className="flex items-start gap-2 text-sm">
                      <ArrowRight size={14} className="mt-1 text-signal shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-signal text-ink px-5 py-2.5 text-sm font-medium hover:brightness-110 transition"
              >
                Start a similar project
                <ArrowRight size={15} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

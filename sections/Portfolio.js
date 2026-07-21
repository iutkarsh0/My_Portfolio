"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, projectFilters } from "@/data/content";
import SectionTag from "@/components/SectionTag";
import CaseStudyModal from "./CaseStudyModal";

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6"
        >
          <div>
            <SectionTag>// Selected work</SectionTag>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl max-w-lg leading-tight">
              A few systems I&apos;ve shipped recently.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {projectFilters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-cursor-hover
                className={`font-mono text-xs px-4 py-2 rounded-full border transition-colors ${
                  filter === f
                    ? "bg-signal text-ink border-signal"
                    : "border-black/15 dark:border-white/15 hover:border-signal hover:text-signal"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          layout
          className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.button
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setActive(p)}
                data-cursor-hover
                className="group text-left rounded-2xl border border-black/10 dark:border-white/10 bg-panel-light dark:bg-panel-dark overflow-hidden hover:border-signal/60 transition-colors"
              >
                <div
                  className="relative h-40 flex items-end p-4 overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${p.accent[0]}, ${p.accent[1]})`,
                  }}
                >
                  <div className="absolute inset-0 bg-grid-dark bg-grid opacity-20" />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-0 transition-opacity" />
                  <span className="relative font-mono text-[11px] tracking-wide text-white/90 bg-black/20 backdrop-blur px-2.5 py-1 rounded-full">
                    {p.category}
                  </span>
                  <div className="absolute top-4 right-4 h-8 w-8 rounded-full bg-white/15 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-300">
                    <ArrowUpRight size={16} className="text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-lg">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-paper2 dark:text-ink2 leading-relaxed">
                    {p.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <CaseStudyModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}

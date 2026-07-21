"use client";

import { motion } from "framer-motion";
import { Code2, Palette, Zap, Layers, Check } from "lucide-react";
import { services } from "@/data/content";
import SectionTag from "@/components/SectionTag";

const ICONS = {
  "web-dev": Code2,
  "ui-ux": Palette,
  automation: Zap,
  "digital-solutions": Layers,
};

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-black/[0.015] dark:bg-white/[0.02]">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionTag>// Services</SectionTag>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl max-w-xl leading-tight">
            What I can take off your plate.
          </h2>
        </motion.div>

        <div className="mt-14 grid sm:grid-cols-2 gap-5">
          {services.map((s, i) => {
            const Icon = ICONS[s.id];
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="group relative rounded-2xl border border-black/10 dark:border-white/10 bg-panel-light dark:bg-panel-dark p-7 overflow-hidden transition-colors hover:border-signal/60"
              >
                {/* Ambient glow on hover */}
                <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-signal/0 group-hover:bg-signal/10 blur-3xl transition-all duration-500" />

                <div className="relative flex items-center justify-between">
                  <div className="h-11 w-11 rounded-xl bg-signal/10 flex items-center justify-center text-signal group-hover:scale-110 group-hover:-rotate-3 transition-transform">
                    <Icon size={20} />
                  </div>
                  <span className="font-mono text-xs text-paper2 dark:text-ink2">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display font-semibold text-xl">
                  {s.title}
                </h3>
                <p className="relative mt-2 text-sm text-paper2 dark:text-ink2 leading-relaxed">
                  {s.description}
                </p>

                <ul className="relative mt-5 space-y-2">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm">
                      <Check size={15} className="mt-0.5 text-wireDeep dark:text-wire shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

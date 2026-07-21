"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, FolderKanban } from "lucide-react";
import { hero } from "@/data/content";
import NetworkNodes from "@/components/NetworkNodes";
import AnimatedCounter from "@/components/AnimatedCounter";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Gentle parallax — the network drifts slower than the scroll, text fades a touch faster.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-24 sm:pt-28"
    >
      {/* Signature animated background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 opacity-70 dark:opacity-60">
        <NetworkNodes />
      </motion.div>
      <div className="absolute inset-0 grid-backdrop pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-paper dark:to-ink pointer-events-none" />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="container-page relative z-10"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.div
            variants={item}
            className="font-mono text-sm text-wireDeep dark:text-wire mb-6"
          >
            {hero.eyebrow}
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-semibold text-[2.4rem] leading-[1.08] sm:text-6xl sm:leading-[1.05] tracking-tight"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-base sm:text-lg text-paper2 dark:text-ink2 max-w-xl leading-relaxed"
          >
            {hero.sub}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={hero.ctaPrimary.href}
              data-cursor-hover
              className="group inline-flex items-center gap-2 rounded-full bg-signal text-ink px-6 py-3 font-medium hover:brightness-110 active:brightness-95 transition"
            >
              <FolderKanban size={17} />
              {hero.ctaPrimary.label}
            </a>
            <a
              href={hero.ctaSecondary.href}
              data-cursor-hover
              className="group inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-white/15 px-6 py-3 font-medium hover:border-signal hover:text-signal transition"
            >
              {hero.ctaSecondary.label}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl border-t border-black/10 dark:border-white/10 pt-8"
          >
            {hero.stats.map((s) => (
              <div key={s.label}>
                <div className="font-display font-semibold text-2xl sm:text-3xl text-signal">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-paper2 dark:text-ink2 leading-snug">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, CheckCircle2, Sparkles } from "lucide-react";
import { pitch } from "@/data/content";
import SectionTag from "@/components/SectionTag";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function FaqItem({ q, a, isOpen, onClick }) {
  return (
    <div className="border-b border-black/10 dark:border-white/10">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-medium">{q}</span>
        <Plus
          size={18}
          className={`shrink-0 text-signal transition-transform duration-300 ${
            isOpen ? "rotate-45" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-paper2 dark:text-ink2 leading-relaxed max-w-xl">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ClientPitch() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="pitch" className="py-24 sm:py-32 bg-black/[0.015] dark:bg-white/[0.02]">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15% 0px" }}
          variants={fadeUp}
        >
          <SectionTag>{pitch.eyebrow}</SectionTag>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl max-w-2xl leading-tight">
            {pitch.heading}
          </h2>
          <p className="mt-4 text-paper2 dark:text-ink2 max-w-xl leading-relaxed">
            {pitch.sub}
          </p>
        </motion.div>

        {/* Vision + Strategy */}
        <div className="mt-14 grid md:grid-cols-2 gap-5">
          {[pitch.vision, pitch.strategy].map((block, i) => (
            <motion.div
              key={block.heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-black/10 dark:border-white/10 bg-panel-light dark:bg-panel-dark p-7"
            >
              <h3 className="font-display font-semibold text-lg">{block.heading}</h3>
              <p className="mt-2 text-sm text-paper2 dark:text-ink2 leading-relaxed">
                {block.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Process timeline — a genuine sequence, so numbering earns its place here */}
        <div className="mt-20">
          <h3 className="font-display font-semibold text-xl mb-10">The Process</h3>
          <div className="relative">
            <div className="hidden sm:block absolute left-[27px] top-2 bottom-2 w-px bg-black/10 dark:bg-white/10" />
            <div className="space-y-8 sm:space-y-10">
              {pitch.steps.map((s, i) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative flex gap-5 sm:gap-6"
                >
                  <div className="relative z-10 shrink-0 h-14 w-14 rounded-full bg-panel-light dark:bg-panel-dark border-2 border-signal flex items-center justify-center font-mono text-sm font-medium">
                    {s.step}
                  </div>
                  <div className="pt-2">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h4 className="font-medium">{s.title}</h4>
                      <span className="font-mono text-xs text-signal">{s.duration}</span>
                    </div>
                    <p className="mt-1 text-sm text-paper2 dark:text-ink2 leading-relaxed max-w-md">
                      {s.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Results + Why Me */}
        <div className="mt-20 grid md:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl border border-black/10 dark:border-white/10 bg-panel-light dark:bg-panel-dark p-7"
          >
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 size={18} className="text-wireDeep dark:text-wire" />
              <h3 className="font-display font-semibold text-lg">{pitch.results.heading}</h3>
            </div>
            <ul className="space-y-3">
              {pitch.results.items.map((r) => (
                <li key={r} className="text-sm text-paper2 dark:text-ink2 leading-relaxed">
                  {r}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-signal/40 bg-signal/[0.06] p-7"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={18} className="text-signal" />
              <h3 className="font-display font-semibold text-lg">{pitch.whyMe.heading}</h3>
            </div>
            <ul className="space-y-3">
              {pitch.whyMe.items.map((r) => (
                <li key={r} className="text-sm text-paper2 dark:text-ink2 leading-relaxed">
                  {r}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-2xl">
          <h3 className="font-display font-semibold text-xl mb-4">Common Questions</h3>
          {pitch.faq.map((f, i) => (
            <FaqItem
              key={f.q}
              q={f.q}
              a={f.a}
              isOpen={openFaq === i}
              onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { about } from "@/data/content";
import SectionTag from "@/components/SectionTag";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-page">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15% 0px" }}
          variants={fadeUp}
        >
          <SectionTag>{about.eyebrow}</SectionTag>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl max-w-2xl leading-tight">
            {about.heading}
          </h2>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-5 gap-12">
          {/* Bio */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-15% 0px" }}
            variants={fadeUp}
            className="lg:col-span-2 space-y-5"
          >
            {about.bio.map((p, i) => (
              <p key={i} className="text-paper2 dark:text-ink2 leading-relaxed">
                {p}
              </p>
            ))}
          </motion.div>

          {/* Skills grid */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
            {about.skills.map((group, i) => (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-black/10 dark:border-white/10 bg-panel-light dark:bg-panel-dark p-5 transition-colors hover:border-signal/60"
              >
                <div className="font-mono text-[11px] uppercase tracking-wide text-wireDeep dark:text-wire mb-3">
                  {group.group}
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="text-sm px-3 py-1 rounded-full bg-black/[0.04] dark:bg-white/[0.06]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-20">
          <div className="relative pl-6 sm:pl-0">
            <div className="sm:grid sm:grid-cols-4 sm:gap-6 relative">
              <div className="hidden sm:block absolute top-[7px] left-0 right-0 h-px bg-black/10 dark:bg-white/10" />
              {about.timeline.map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="relative pb-8 sm:pb-0 border-l sm:border-l-0 border-black/10 dark:border-white/10 pl-6 sm:pl-0 last:pb-0"
                >
                  <div className="absolute -left-[5px] top-1 sm:static sm:mb-3 h-2.5 w-2.5 rounded-full bg-signal sm:h-2 sm:w-2" />
                  <div className="font-mono text-xs text-signal">{t.year}</div>
                  <div className="font-medium mt-1">{t.title}</div>
                  <div className="text-sm text-paper2 dark:text-ink2 mt-1 leading-relaxed">
                    {t.detail}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

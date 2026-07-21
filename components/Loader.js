"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINES = ["initializing systems", "loading assets", "compiling ideas", "ready"];

/**
 * Brief boot-sequence style loader — reinforces the "engineering console"
 * personality on first paint. Runs once, then unmounts itself.
 */
export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const stepMs = 380;
    const lineTimer = setInterval(() => {
      setLineIndex((i) => Math.min(i + 1, LINES.length - 1));
    }, stepMs);

    const done = setTimeout(() => setVisible(false), stepMs * LINES.length + 250);

    return () => {
      clearInterval(lineTimer);
      clearTimeout(done);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] bg-ink flex items-center justify-center"
        >
          <div className="font-mono text-sm text-ink2">
            <span className="text-signal">$</span> {LINES[lineIndex]}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
            >
              _
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/content";
import { Github, Linkedin, Twitter } from "lucide-react";

const ICONS = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Twitter: Twitter,
};

/**
 * A thin "system status" strip fixed to the top of the page.
 * This is the site's signature structural device — it frames the whole
 * portfolio like a live console rather than a static brochure page.
 */
export default function StatusBar() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    update();
    const id = setInterval(update, 1000 * 30);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hidden sm:flex fixed top-0 inset-x-0 z-[60] h-9 items-center justify-between px-6 md:px-10 border-b border-black/[0.06] dark:border-white/[0.08] bg-paper/80 dark:bg-ink/80 backdrop-blur-md font-mono text-[11px] tracking-wide">
      <div className="flex items-center gap-2 text-paper2 dark:text-ink2">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 animate-blink" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
        </span>
        <span>{site.tagline.toUpperCase()}</span>
      </div>

      <div className="flex items-center gap-4 text-paper2 dark:text-ink2">
        {site.socials.map(({ label, href }) => {
          const Icon = ICONS[label];
          return (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={label}
              className="hover:text-signal transition-colors"
            >
              {Icon ? <Icon size={13} /> : label}
            </a>
          );
        })}
        {time && <span className="tabular-nums opacity-70">{time} LOCAL</span>}
      </div>
    </div>
  );
}

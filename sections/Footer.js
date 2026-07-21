import { site, nav, footer } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 py-10">
      <div className="container-page flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-paper2 dark:text-ink2">
        <div className="font-display font-medium text-current">
          {site.name}
          <span className="text-signal">.</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-signal transition-colors">
              {item.label}
            </a>
          ))}
        </div>

        <div className="font-mono text-xs text-center sm:text-right">
          {footer.note}
          <br />© {new Date().getFullYear()} {site.name}
        </div>
      </div>
    </footer>
  );
}

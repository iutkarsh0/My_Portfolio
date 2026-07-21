// Self-hosted fonts (via @fontsource) instead of next/font/google.
// This keeps the whole build 100% offline-capable — no external
// network call to Google at build time, deploy time, or page load.
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

import "./globals.css";
import { ThemeProvider } from "next-themes";
import { site } from "@/data/content";

export const metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.tagline + " — portfolio and project inquiries.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

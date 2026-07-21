// ═══════════════════════════════════════════════════════════════
// ALL YOUR SITE TEXT LIVES HERE.
// Edit this file to update your portfolio — you never need to
// touch any component code to change words, projects, or links.
// ═══════════════════════════════════════════════════════════════

export const site = {
  name: "Alex Rivera", // ← EDIT: your name or brand
  role: "Full-Stack Developer & Automation Specialist",
  tagline: "Available for new projects",
  email: "hello@alexrivera.dev", // ← EDIT: your real email
  location: "Remote / Worldwide",
  socials: [
    { label: "GitHub", href: "https://github.com/yourhandle" },
    { label: "LinkedIn", href: "https://linkedin.com/in/yourhandle" },
    { label: "Twitter", href: "https://twitter.com/yourhandle" },
  ],
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Proposal", href: "#pitch" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "// Full-stack development & automation",
  headline: "I build digital systems that run the business while you sleep.",
  sub: "I design and ship websites, products, and internal automations for founders who'd rather spend their time on customers than on code. Fewer manual steps, faster launches, systems that hold up under real usage.",
  ctaPrimary: { label: "View Projects", href: "#work" },
  ctaSecondary: { label: "Start a Project", href: "#contact" },
  stats: [
    { value: 40, suffix: "+", label: "Projects shipped" },
    { value: 6, suffix: "", label: "Years building" },
    { value: 98, suffix: "%", label: "Client retention" },
    { value: 12, suffix: "hrs", label: "Avg. weekly hours saved per client" },
  ],
};

export const about = {
  eyebrow: "// About",
  heading: "The engineer clients call when \"just a website\" isn't enough.",
  bio: [
    "I'm a full-stack developer who got tired of watching good businesses run on duct-taped spreadsheets and manual busywork. So I started building the systems instead — sites that convert, dashboards that report themselves, workflows that used to take an afternoon and now take a click.",
    "I work directly with founders and small teams, not through a layer of account managers. That means faster decisions, fewer meetings, and a build that actually matches how you work.",
  ],
  skills: [
    { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Framer Motion"] },
    { group: "Backend", items: ["Node.js", "PostgreSQL", "REST & GraphQL APIs", "Supabase"] },
    { group: "Automation", items: ["Zapier / Make", "Python scripting", "Workflow design", "API integrations"] },
    { group: "Tooling", items: ["Figma", "Git/GitHub", "Vercel", "CI/CD"] },
  ],
  timeline: [
    { year: "2019", title: "Started freelancing", detail: "Left agency work to build direct client relationships." },
    { year: "2021", title: "First automation client", detail: "Replaced a 6-hour manual reporting process with a same-day dashboard." },
    { year: "2023", title: "40+ projects shipped", detail: "Across e-commerce, SaaS, and internal ops tooling." },
    { year: "Now", title: "Taking on select new projects", detail: "Focused on founders who need a technical partner, not just a vendor." },
  ],
};

export const services = [
  {
    id: "web-dev",
    title: "Web Development",
    description: "Fast, responsive websites and web apps built on modern frameworks — not page builders.",
    benefits: ["Sub-2s load times", "SEO-ready structure", "Scales with your traffic"],
  },
  {
    id: "ui-ux",
    title: "UI/UX Design",
    description: "Interfaces designed around how your customers actually make decisions, not just how they look.",
    benefits: ["Conversion-focused layouts", "Full design system", "Mobile-first from day one"],
  },
  {
    id: "automation",
    title: "Automation",
    description: "I find the repetitive parts of your workflow and quietly remove them.",
    benefits: ["Fewer manual errors", "Hours back every week", "Systems that scale without new hires"],
  },
  {
    id: "digital-solutions",
    title: "Digital Solutions",
    description: "Custom tools and integrations for the gaps off-the-shelf software doesn't cover.",
    benefits: ["Built around your process", "Integrates your existing stack", "Ongoing support included"],
  },
];

// Each project needs no image file — "accent" drives a generated gradient card.
export const projects = [
  {
    id: "proj-1",
    title: "Northline Commerce",
    category: "Web Development",
    accent: ["#FF7A45", "#FF4D6D"],
    summary: "E-commerce rebuild for a DTC skincare brand.",
    problem: "Legacy store took 6.8s to load and checkout abandonment sat at 68%.",
    solution: "Rebuilt on Next.js with an optimized checkout flow and edge caching.",
    stack: ["Next.js", "Stripe", "Tailwind CSS", "Vercel"],
    results: ["Load time cut to 1.4s", "Checkout abandonment down 31%", "Mobile conversion up 2.1x"],
  },
  {
    id: "proj-2",
    title: "Ledgerly Ops Dashboard",
    category: "Automation",
    accent: ["#4FD1C5", "#3B82F6"],
    summary: "Internal dashboard replacing a manual weekly reporting process.",
    problem: "Finance team spent ~6 hours every Monday assembling reports by hand across 4 tools.",
    solution: "Built an automated pipeline pulling data into a live, filterable dashboard.",
    stack: ["React", "Node.js", "PostgreSQL", "Make.com"],
    results: ["6 hrs/week saved", "Zero manual data-entry errors since launch", "Reports now update in real time"],
  },
  {
    id: "proj-3",
    title: "Fieldwork Studio",
    category: "UI/UX Design",
    accent: ["#8B5CF6", "#4FD1C5"],
    summary: "Brand site and case-study system for a design consultancy.",
    problem: "Agency's portfolio felt generic and wasn't converting inquiry traffic.",
    solution: "Designed a distinct visual identity and modular case-study template.",
    stack: ["Figma", "Next.js", "Framer Motion"],
    results: ["Inquiry form submissions up 3x", "Avg. session time up 54%", "Two press features post-launch"],
  },
  {
    id: "proj-4",
    title: "RouteIQ Integration Layer",
    category: "Digital Solutions",
    accent: ["#FF7A45", "#8B5CF6"],
    summary: "Custom middleware connecting a logistics client's CRM, inventory, and billing tools.",
    problem: "Three systems didn't talk to each other, forcing daily manual reconciliation.",
    solution: "Built a custom API integration layer syncing all three in near real time.",
    stack: ["Node.js", "REST APIs", "PostgreSQL", "Docker"],
    results: ["Reconciliation time down from 3 hrs/day to ~5 min", "Eliminated duplicate billing errors"],
  },
  {
    id: "proj-5",
    title: "Almanac SaaS Landing",
    category: "Web Development",
    accent: ["#3B82F6", "#4FD1C5"],
    summary: "Marketing site and onboarding flow for an early-stage SaaS product.",
    problem: "Pre-launch site wasn't converting waitlist signups from paid traffic.",
    solution: "Rebuilt messaging hierarchy and shipped a lightweight, fast-loading site.",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    results: ["Waitlist conversion up from 2.1% to 6.4%", "Page speed score: 98/100"],
  },
  {
    id: "proj-6",
    title: "Coastline Ops Automation",
    category: "Automation",
    accent: ["#FF4D6D", "#FF7A45"],
    summary: "Order-to-fulfillment automation for a small e-commerce operator.",
    problem: "Owner was manually copying orders between a store, spreadsheet, and shipping tool.",
    solution: "Connected all three with an automated pipeline and exception alerts.",
    stack: ["Zapier", "Google Sheets API", "Shopify API"],
    results: ["~10 hrs/week returned to the owner", "Same-day fulfillment rate up to 96%"],
  },
];

export const projectFilters = ["All", "Web Development", "UI/UX Design", "Automation", "Digital Solutions"];

export const pitch = {
  eyebrow: "// How we'd work together",
  heading: "Think of this as the proposal, before you even ask for one.",
  sub: "This is the same process I walk paying clients through — so you know exactly what working together looks like before we ever get on a call.",
  vision: {
    heading: "Project Vision",
    body: "Every engagement starts with one question: what does this system need to do for your business in six months, not just at launch? We define that first, then build backward from it — so the site or tool you get is a foundation, not a dead end.",
  },
  strategy: {
    heading: "Strategy",
    body: "I audit what you have (site, workflow, or tooling), identify the highest-leverage fix — usually the thing costing you the most time or the most customers — and scope a build around that, not around a generic package.",
  },
  steps: [
    { step: "01", title: "Discovery Call", detail: "30 minutes. We talk through your goals, constraints, and what \"done\" looks like.", duration: "Day 1" },
    { step: "02", title: "Proposal & Scope", detail: "You get a fixed-scope plan with timeline and price — no surprise invoices.", duration: "Day 2–3" },
    { step: "03", title: "Build", detail: "Regular check-ins, staged previews — you see progress, not just a final reveal.", duration: "Week 1–3" },
    { step: "04", title: "Launch", detail: "Deployed, tested on real devices, and handed off with clear documentation.", duration: "Week 3–4" },
    { step: "05", title: "Support", detail: "A window of post-launch support to fix edge cases and tune based on real usage.", duration: "Ongoing" },
  ],
  results: {
    heading: "Expected Results",
    items: [
      "A faster, more reliable system than what you have today",
      "Fewer manual steps for you or your team",
      "A build you can hand to another developer later without starting over",
    ],
  },
  whyMe: {
    heading: "Why Work With Me",
    items: [
      "You talk directly to the person building it — no account managers, no hand-offs",
      "Fixed scope and price, agreed before work starts",
      "I build for what happens after launch, not just launch day",
    ],
  },
  faq: [
    { q: "How much does a typical project cost?", a: "It depends on scope — a marketing site and a full automation build aren't priced the same. You'll get a fixed quote after the discovery call, before any work starts." },
    { q: "How long does a project take?", a: "Most sites take 2–4 weeks. Automation and integration projects vary more depending on how many systems are involved — I'll give you a real timeline in the proposal, not a placeholder." },
    { q: "What if I need changes after launch?", a: "Every project includes a post-launch support window. After that, I offer ongoing maintenance if you want it — no obligation either way." },
    { q: "Do I own the code?", a: "Yes. What I build is yours — including source files and documentation, so you're never locked to me specifically." },
  ],
};

export const contact = {
  eyebrow: "// Let's talk",
  heading: "Have a project in mind?",
  sub: "Tell me what you're trying to fix or build. I read every message myself and reply within one business day.",
};

export const footer = {
  note: "Built with Next.js, Tailwind CSS, and Framer Motion.",
};

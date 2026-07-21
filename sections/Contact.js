"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Mail, MapPin } from "lucide-react";
import { contact, site } from "@/data/content";
import SectionTag from "@/components/SectionTag";

// ─────────────────────────────────────────────────────────────────
// TO RECEIVE REAL SUBMISSIONS (still 100% free):
// 1. Create a free form at https://formspree.io (or similar)
// 2. Paste your endpoint URL below
// 3. That's it — no backend server needed.
// Leave this blank to keep the form in local "demo" mode.
// ─────────────────────────────────────────────────────────────────
const FORM_ENDPOINT = ""; // e.g. "https://formspree.io/f/abcdwxyz"

const BUDGETS = ["Under $1k", "$1k – $5k", "$5k – $15k", "$15k+", "Not sure yet"];

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", budget: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = "Please enter your name.";
    if (!values.email.trim()) {
      next.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = "That email doesn't look right.";
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = "Tell me a bit more — at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");

    if (!FORM_ENDPOINT) {
      // Demo mode — no endpoint configured yet.
      await new Promise((res) => setTimeout(res, 700));
      setStatus("success");
      return;
    }

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <section id="contact" className="py-24 sm:py-32">
        <div className="container-page">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl mx-auto text-center rounded-2xl border border-black/10 dark:border-white/10 bg-panel-light dark:bg-panel-dark p-12"
          >
            <CheckCircle2 size={40} className="mx-auto text-wireDeep dark:text-wire" />
            <h3 className="mt-5 font-display font-semibold text-2xl">Message sent.</h3>
            <p className="mt-2 text-paper2 dark:text-ink2">
              Thanks for reaching out — I read every message myself and reply within one
              business day.
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.6 }}
          className="grid lg:grid-cols-5 gap-12"
        >
          <div className="lg:col-span-2">
            <SectionTag>{contact.eyebrow}</SectionTag>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl leading-tight">
              {contact.heading}
            </h2>
            <p className="mt-4 text-paper2 dark:text-ink2 leading-relaxed max-w-sm">
              {contact.sub}
            </p>

            <div className="mt-8 space-y-3 font-mono text-sm">
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-2 hover:text-signal transition-colors"
              >
                <Mail size={15} /> {site.email}
              </a>
              <div className="flex items-center gap-2 text-paper2 dark:text-ink2">
                <MapPin size={15} /> {site.location}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-3 grid sm:grid-cols-2 gap-5"
          >
            <div className="sm:col-span-1">
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={values.name}
                onChange={(e) => setValues({ ...values, name: e.target.value })}
                className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-signal transition-colors"
                placeholder="Jane Doe"
              />
              {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
            </div>

            <div className="sm:col-span-1">
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={values.email}
                onChange={(e) => setValues({ ...values, email: e.target.value })}
                className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-signal transition-colors"
                placeholder="jane@company.com"
              />
              {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="budget" className="block text-sm font-medium mb-2">
                Approximate budget{" "}
                <span className="text-paper2 dark:text-ink2 font-normal">(optional)</span>
              </label>
              <select
                id="budget"
                value={values.budget}
                onChange={(e) => setValues({ ...values, budget: e.target.value })}
                className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-signal transition-colors"
              >
                <option value="">Select a range</option>
                {BUDGETS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="block text-sm font-medium mb-2">
                Project details
              </label>
              <textarea
                id="message"
                rows={5}
                value={values.message}
                onChange={(e) => setValues({ ...values, message: e.target.value })}
                className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-transparent px-4 py-3 text-sm outline-none focus:border-signal transition-colors resize-none"
                placeholder="What are you trying to build or fix?"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === "sending"}
                data-cursor-hover
                className="inline-flex items-center gap-2 rounded-full bg-signal text-ink px-6 py-3 font-medium hover:brightness-110 active:brightness-95 transition disabled:opacity-60"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {status === "sending" ? (
                    <motion.span
                      key="sending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      Sending…
                    </motion.span>
                  ) : (
                    <motion.span
                      key="send"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      Send Message <Send size={15} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              {status === "error" && (
                <p className="mt-3 text-sm text-red-500">
                  Something went wrong — please email {site.email} directly.
                </p>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="relative isolate overflow-hidden rounded-3xl border border-white/10 p-10 text-center sm:p-16">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-fuchsia-600/20 via-purple-700/10 to-cyan-500/20" />
        <div className="absolute inset-0 -z-10 grid-bg opacity-50" />

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs uppercase tracking-[0.3em] text-white/60"
        >
          Let&apos;s build
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-3 max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-6xl"
        >
          Have a project in mind?{" "}
          <span className="text-gradient">Let&apos;s make it move.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mx-auto mt-4 max-w-xl text-white/70"
        >
          Available for freelance, full-time and collaborations. I usually reply within a day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="mailto:lakshitsharma4748@gmail.com"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition hover:scale-[1.03]"
          >
            <Mail className="h-4 w-4" />
            lakshitsharma4748@gmail.com
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href="https://github.com/lakshitsharma4748-prog"
            target="_blank"
            rel="noreferrer"
            className="glass border-gradient inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white transition hover:scale-[1.03]"
          >
            GitHub
          </a>
        </motion.div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 text-xs text-white/40 sm:flex-row">
        <span>© 2026 Lakshit Sharma. Crafted with React, Three.js & too much coffee.</span>
        <span>Made in India · Available worldwide</span>
      </div>
    </section>
  );
}

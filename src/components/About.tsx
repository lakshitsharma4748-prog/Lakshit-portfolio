"use client";
import { motion } from "framer-motion";

// TODO (Lakshit): put real numbers here, or delete the ones that don't apply yet.
const stats = [
  { n: "—", l: "Years coding" },
  { n: "—", l: "Projects shipped" },
  { n: "—", l: "Open-source repos" },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="glass border-gradient relative overflow-hidden rounded-3xl p-8 sm:p-12">
        <div className="absolute inset-0 -z-10 grid-bg opacity-40" />
        <div className="absolute -top-20 -right-10 -z-10 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 -z-10 h-72 w-72 rounded-full bg-violet-700/12 blur-3xl" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs uppercase tracking-[0.3em] text-white/50"
            >
              About
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              A bit about <span className="text-gradient">me</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-5 max-w-2xl text-white/70"
            >
              I&apos;m Lakshit, a web developer. I like building sites that are quick,
              responsive and a little bit fun to use. Most of my work is in React,
              Next.js and Three.js. This is placeholder text — swap it for a few real
              sentences about who you are, what you&apos;re working on, and what you
              want to do next.
            </motion.p>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            {stats.map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="rounded-2xl border border-white/10 bg-black/30 p-5"
              >
                <div className="text-3xl font-semibold tracking-tight text-gradient">{s.n}</div>
                <div className="mt-1 text-xs text-white/60">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

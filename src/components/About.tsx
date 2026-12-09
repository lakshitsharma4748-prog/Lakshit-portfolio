"use client";
import { motion } from "framer-motion";

const stats = [
  { n: "4+", l: "Years building for the web" },
  { n: "30+", l: "Shipped projects" },
  { n: "12", l: "Open-source repos" },
  { n: "∞", l: "Ideas in Figma" },
];

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="glass border-gradient relative overflow-hidden rounded-3xl p-8 sm:p-12">
        <div className="absolute inset-0 -z-10 grid-bg opacity-40" />
        <div className="absolute -top-20 -right-10 -z-10 h-72 w-72 rounded-full bg-fuchsia-500/25 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 -z-10 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl" />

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
              I design and build things that <span className="text-gradient">move</span>.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-5 max-w-2xl text-white/70"
            >
              I&apos;m Lakshit — a web developer who likes blurring the line between
              interface and interaction. I care about typography, timing, the 60fps
              of a hover state, and the delta between what a product does and how it
              <em> feels</em>. I ship in React, Next.js and Three.js, and I&apos;m most
              at home where design, code and motion overlap.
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

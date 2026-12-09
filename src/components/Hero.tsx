"use client";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight, Code2, Mail, X } from "lucide-react";

const Hero3D = dynamic(() => import("./Hero3D"), { ssr: false });

const words = ["Lakshit", "Sharma"];

export default function Hero() {
  return (
    <section id="home" className="relative isolate min-h-[100svh] w-full overflow-hidden">
      <div className="absolute inset-0 -z-10 grid-bg" />
      <div className="absolute inset-0 -z-10">
        <Hero3D />
      </div>

      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 pt-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-white/70"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for new projects · 2026
        </motion.div>

        <h1 className="flex flex-wrap justify-center gap-x-5 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl md:text-[7rem]">
          {words.map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-gradient"
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 max-w-2xl text-balance text-base text-white/70 sm:text-lg"
        >
          Full-stack web developer building immersive, performant interfaces with
          <span className="text-white"> React</span>,
          <span className="text-white"> Next.js</span> and
          <span className="text-white"> Three.js</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition hover:scale-[1.03]"
          >
            View my work
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="glass border-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/90 transition hover:scale-[1.03]"
          >
            Get in touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="mt-10 flex items-center gap-4 text-white/60"
        >
          <a href="https://github.com/lakshitsharma4748-prog" target="_blank" rel="noreferrer" className="transition hover:text-white" aria-label="GitHub"><Code2 size={18} /></a>
          <a href="#" className="transition hover:text-white" aria-label="X"><X size={18} /></a>
          <a href="mailto:lakshitsharma4748@gmail.com" className="transition hover:text-white" aria-label="Email"><Mail size={18} /></a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-2 w-1 rounded-full bg-white/70"
          />
        </div>
      </motion.div>
    </section>
  );
}

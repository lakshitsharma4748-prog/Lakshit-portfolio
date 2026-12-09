"use client";
import { motion } from "framer-motion";

const items = [
  "React", "Next.js", "Three.js", "TypeScript", "Framer Motion",
  "Tailwind", "GSAP", "WebGL", "Node.js", "tRPC", "Postgres",
];

export default function Marquee() {
  const row = [...items, ...items];
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-black/20 py-6">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="flex w-max gap-10 whitespace-nowrap text-xl font-medium text-white/50 sm:text-2xl"
      >
        {row.map((it, i) => (
          <span key={i} className="flex items-center gap-10">
            <span>{it}</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
          </span>
        ))}
      </motion.div>
    </section>
  );
}

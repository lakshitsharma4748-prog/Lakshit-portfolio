"use client";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const SkillsOrb = dynamic(() => import("./SkillsOrb"), { ssr: false });

const stacks = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"] },
  { title: "3D & Motion", items: ["Three.js", "React Three Fiber", "GSAP", "WebGL", "Shader basics"] },
  { title: "Backend", items: ["Node.js", "tRPC", "Prisma", "Postgres", "Redis"] },
  { title: "Tooling", items: ["Vite", "Vitest", "Playwright", "Docker", "GitHub Actions"] },
];

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-white/50"
          >
            Toolbelt
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            A full stack, tuned for <span className="text-gradient">motion & craft</span>
          </motion.h2>
          <p className="mt-4 max-w-md text-white/70">
            I pick tools that let me ship fast without giving up on polish — the stack is just a
            means to the feeling of a product.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {stacks.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="glass rounded-2xl p-4"
              >
                <div className="mb-2 text-sm font-medium text-white/90">{s.title}</div>
                <ul className="space-y-1 text-sm text-white/60">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-400" />
                      {it}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="relative h-[520px] w-full">
          <div className="absolute inset-0 -z-10 rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-transparent to-cyan-500/10" />
          <SkillsOrb />
        </div>
      </div>
    </section>
  );
}

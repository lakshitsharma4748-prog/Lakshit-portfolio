"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

type Project = {
  title: string;
  description: string;
  tags: string[];
  gradient: string;
  href?: string;
};

const projects: Project[] = [
  {
    title: "Nebula Commerce",
    description:
      "3D-enhanced e-commerce storefront with real-time product configurators and streaming checkout.",
    tags: ["Next.js", "Three.js", "Stripe"],
    gradient: "from-fuchsia-500 via-purple-500 to-cyan-500",
  },
  {
    title: "Pulse Analytics",
    description:
      "A sleek analytics dashboard with animated charts, cohort explorers and a plugin system.",
    tags: ["React", "D3", "tRPC"],
    gradient: "from-cyan-400 via-sky-500 to-indigo-600",
  },
  {
    title: "Orbit CMS",
    description:
      "Headless CMS with a block-based editor, live preview and a visual schema builder.",
    tags: ["TypeScript", "Postgres", "Prisma"],
    gradient: "from-amber-400 via-rose-500 to-pink-600",
  },
  {
    title: "Voxel Playground",
    description:
      "WebGPU-powered voxel sandbox with lighting, physics and a mod API runnable in the browser.",
    tags: ["WebGPU", "Rust/WASM", "R3F"],
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
  },
];

function Card({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const sRx = useSpring(rx, { stiffness: 180, damping: 18 });
  const sRy = useSpring(ry, { stiffness: 180, damping: 18 });
  const rotateX = useTransform(sRx, (v) => `${v}deg`);
  const rotateY = useTransform(sRy, (v) => `${v}deg`);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 18);
    rx.set(-py * 18);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] p-6 transition-shadow hover:shadow-[0_30px_100px_-20px_rgba(168,85,247,0.3)]"
    >
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-br ${project.gradient} opacity-30 blur-2xl transition-opacity group-hover:opacity-60`}
      />
      <div className="absolute inset-0 -z-10 grid-bg opacity-40" />

      <div className="flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <span className="rounded-full border border-white/10 bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-widest text-white/60">
            Case study · 0{index + 1}
          </span>
          <ArrowUpRight className="h-5 w-5 text-white/60 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
        </div>

        <div>
          <h3 className="text-2xl font-semibold tracking-tight">{project.title}</h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
            {project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-black/30 px-2 py-0.5 text-xs text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-32">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase tracking-[0.3em] text-white/50"
          >
            Selected work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"
          >
            Projects that push the <span className="text-gradient">web forward</span>
          </motion.h2>
        </div>
        <p className="max-w-sm text-sm text-white/60">
          A mix of client, team and side projects — each with its own constraints, goals and lessons.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((p, i) => (
          <Card key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

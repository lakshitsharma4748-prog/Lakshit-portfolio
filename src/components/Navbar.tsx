"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={`glass border-gradient flex items-center gap-1 rounded-full px-3 py-2 transition-all ${
          scrolled ? "shadow-[0_10px_40px_-10px_rgba(168,85,247,0.4)]" : ""
        }`}
      >
        <a href="#home" className="px-3 py-1 text-sm font-semibold tracking-tight">
          <span className="text-gradient">LS.</span>
        </a>
        <div className="mx-1 hidden h-5 w-px bg-white/10 sm:block" />
        <ul className="hidden items-center sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative rounded-full px-3 py-1.5 text-sm text-white/70 transition hover:text-white"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="ml-1 rounded-full bg-white px-3 py-1.5 text-sm font-medium text-black transition hover:bg-white/90"
        >
          Hire me
        </a>
      </nav>
    </motion.header>
  );
}

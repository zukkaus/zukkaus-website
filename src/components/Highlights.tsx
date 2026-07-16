"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Layers, Compass, ShieldCheck, ArrowRight, type LucideIcon } from "lucide-react";

type Highlight = {
  icon: LucideIcon;
  title: string;
  blurb: string;
  href: string;
};

const HIGHLIGHTS: Highlight[] = [
  {
    icon: Layers,
    title: "Services",
    blurb:
      "Microsoft licensing, SentinelOne, Proofpoint Essentials, Exclaimer, AWS infrastructure, and managed IT support.",
    href: "/services",
  },
  {
    icon: Compass,
    title: "How We Work",
    blurb:
      "A clear five-step process, from an initial audit to always-on monitoring and optimization.",
    href: "/process",
  },
  {
    icon: ShieldCheck,
    title: "Why Zukkaus",
    blurb:
      "One accountable team, transparent pricing, and a security-first approach to every engagement.",
    href: "/why-us",
  },
];

export default function Highlights() {
  return (
    <section className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl grid sm:grid-cols-3 gap-6">
        {HIGHLIGHTS.map((h, i) => (
          <motion.div
            key={h.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <Link
              href={h.href}
              className="group block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-cyan-400/30 hover:bg-white/[0.05] transition-colors"
            >
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-cyan-300 group-hover:from-cyan-400 group-hover:to-indigo-500 group-hover:text-[#05070d] transition-colors">
                <h.icon size={20} strokeWidth={2} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{h.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{h.blurb}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-cyan-300">
                Learn more
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

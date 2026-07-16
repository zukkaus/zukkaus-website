"use client";

import { motion } from "framer-motion";
import { Layers, HandCoins, Radar, Lock } from "lucide-react";

const PLATFORMS = ["Microsoft 365", "SentinelOne", "Proofpoint Essentials", "Exclaimer", "AWS"];

const REASONS = [
  {
    icon: Layers,
    title: "One team, whole stack",
    desc: "Licensing, security, email, and cloud — coordinated by people who already know your environment.",
  },
  {
    icon: HandCoins,
    title: "Transparent pricing",
    desc: "Clear quotes before work starts. No surprise line items buried in a vendor invoice.",
  },
  {
    icon: Radar,
    title: "Proactive, not reactive",
    desc: "Monitoring and maintenance catch problems early, instead of waiting for something to break.",
  },
  {
    icon: Lock,
    title: "Security-first approach",
    desc: "Every engagement is scoped with endpoint and email security as a baseline, not an add-on.",
  },
];

export default function Trust() {
  return (
    <section id="why-us" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-cyan-400">Why Zukkaus</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
            Built for businesses that can&apos;t afford IT guesswork.
          </h2>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 gap-8">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex gap-4"
            >
              <div className="shrink-0 grid place-items-center h-11 w-11 rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-cyan-300">
                <r.icon size={20} strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold">{r.title}</h3>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 border-t border-white/5 pt-10">
          <p className="text-center text-xs uppercase tracking-widest text-slate-500 mb-6">
            Platforms we deploy &amp; support
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {PLATFORMS.map((p) => (
              <span
                key={p}
                className="font-display text-lg sm:text-xl font-semibold text-slate-500 hover:text-slate-300 transition-colors"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

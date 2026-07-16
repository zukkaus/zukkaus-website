"use client";

import { motion } from "framer-motion";

const STATS = [
  { value: "24/7", label: "Monitoring & support" },
  { value: "5", label: "Security & licensing platforms managed" },
  { value: "<1hr", label: "Typical response time" },
  { value: "100%", label: "Cloud-ready infrastructure" },
];

export default function Stats() {
  return (
    <section className="relative border-y border-white/5 bg-white/[0.02] px-6 py-14">
      <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <div className="font-display text-3xl sm:text-4xl font-semibold text-gradient">
              {s.value}
            </div>
            <div className="mt-2 text-sm text-slate-400">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

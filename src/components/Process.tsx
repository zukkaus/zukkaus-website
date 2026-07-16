"use client";

import { motion } from "framer-motion";

const STEPS = [
  {
    n: "01",
    title: "Discover",
    desc: "We audit your current licensing, security posture, and infrastructure to find gaps and quick wins.",
  },
  {
    n: "02",
    title: "Design",
    desc: "We map a plan across licensing, endpoint security, email protection, and cloud architecture.",
  },
  {
    n: "03",
    title: "Deploy",
    desc: "We roll out changes with minimal disruption — migrations, tooling, and configuration handled end to end.",
  },
  {
    n: "04",
    title: "Support",
    desc: "Our helpdesk and monitoring keep watch 24/7, so issues get caught before they become outages.",
  },
  {
    n: "05",
    title: "Optimize",
    desc: "We continuously review cost, performance, and security to keep your stack sharp as you grow.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative px-6 py-28 bg-white/[0.02] border-y border-white/5">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-cyan-400">How we work</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
            A clear process, from audit to always-on support.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-5 gap-6">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative"
            >
              <div className="font-display text-4xl font-semibold text-white/10">{step.n}</div>
              <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-3 -right-3 h-px w-6 bg-gradient-to-r from-cyan-400/40 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

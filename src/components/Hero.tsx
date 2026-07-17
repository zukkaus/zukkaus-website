"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import ParticleField from "@/components/ParticleField";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-28 px-6">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl animate-float-slow" />
      <div className="absolute top-10 -right-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl animate-float" />
      <ParticleField />

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-slate-300 mb-8"
        >
          <ShieldCheck size={14} className="text-cyan-400" />
          Licensing, security &amp; cloud infrastructure — under one roof
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight leading-[1.05]"
        >
          IT infrastructure
          <br />
          that just <span className="text-gradient">works.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-8 text-lg text-slate-400 max-w-2xl mx-auto"
        >
          Zukkaus is the managed IT partner behind the scenes for growing businesses —
          Microsoft licensing, endpoint security, email protection, and AWS cloud
          architecture, handled by one accountable team.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white text-[#05070d] font-medium px-6 py-3 hover:bg-slate-200 transition-colors"
          >
            Get a Free Consultation
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-slate-200 hover:bg-white/5 transition-colors"
          >
            Explore Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

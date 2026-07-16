"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="relative px-6 pb-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-white/[0.02] to-indigo-500/10 p-10 sm:p-14 text-center"
      >
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
          Ready to take IT off your plate?
        </h2>
        <p className="mt-4 text-slate-400 max-w-xl mx-auto">
          Tell us where things stand today and we&apos;ll come back with a clear plan — no obligation.
        </p>
        <Link
          href="/contact"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white text-[#05070d] font-medium px-6 py-3 hover:bg-slate-200 transition-colors"
        >
          Get a Free Consultation
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </section>
  );
}

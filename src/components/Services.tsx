"use client";

import { motion } from "framer-motion";
import {
  AppWindow,
  Shield,
  MailWarning,
  PenSquare,
  Cloud,
  Headset,
  type LucideIcon,
} from "lucide-react";

type Service = {
  icon: LucideIcon;
  title: string;
  blurb: string;
  points: string[];
};

const SERVICES: Service[] = [
  {
    icon: AppWindow,
    title: "Microsoft Licensing",
    blurb:
      "Microsoft 365 and enterprise licensing sourced, sized, and managed so you're never over-paying or under-covered.",
    points: ["License audits & right-sizing", "Tenant setup & migration", "Renewal management"],
  },
  {
    icon: Shield,
    title: "SentinelOne Endpoint Security",
    blurb:
      "Autonomous, AI-driven endpoint protection deployed and monitored across every device in your fleet.",
    points: ["Real-time threat detection", "Automated remediation", "Fleet-wide visibility"],
  },
  {
    icon: MailWarning,
    title: "Proofpoint Essentials",
    blurb:
      "Email security and continuity that keeps phishing, malware, and spoofing out of your inbox.",
    points: ["Advanced threat filtering", "Email continuity", "Data loss prevention"],
  },
  {
    icon: PenSquare,
    title: "Exclaimer",
    blurb:
      "Consistent, professional email signatures managed centrally across every employee and campaign.",
    points: ["Centralized signature design", "Brand consistency", "Campaign banners"],
  },
  {
    icon: Cloud,
    title: "AWS Infrastructure",
    blurb:
      "Cloud architecture built for reliability and scale — from a first migration to multi-account environments.",
    points: ["Architecture & migration", "Cost & performance tuning", "Ongoing cloud management"],
  },
  {
    icon: Headset,
    title: "Managed IT Support",
    blurb:
      "A responsive helpdesk and proactive monitoring that keeps everyday IT friction off your plate.",
    points: ["Helpdesk & on-site support", "Proactive monitoring", "Vendor management"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-widest text-cyan-400">Services</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
            Everything your stack needs, one accountable partner.
          </h2>
          <p className="mt-4 text-slate-400">
            We fold licensing, security, communication tools, and cloud engineering into a
            single relationship — so nothing falls through the cracks between vendors.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-cyan-400/30 hover:bg-white/[0.05] transition-colors"
            >
              <div className="grid place-items-center h-11 w-11 rounded-xl bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 text-cyan-300 group-hover:from-cyan-400 group-hover:to-indigo-500 group-hover:text-[#05070d] transition-colors">
                <s.icon size={20} strokeWidth={2} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.blurb}</p>
              <ul className="mt-4 space-y-1.5">
                {s.points.map((p) => (
                  <li key={p} className="text-xs text-slate-500 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-cyan-400" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

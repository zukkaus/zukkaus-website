"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, ArrowRight, Check, AlertCircle } from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Consultation request from ${name}`,
          from_name: "Zukkaus Website",
          name,
          email,
          company,
          message,
        }),
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative px-6 py-28 border-t border-white/5">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-8 sm:p-12 grid md:grid-cols-2 gap-12"
        >
          <div>
            <span className="text-xs uppercase tracking-widest text-cyan-400">Get in touch</span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              Let&apos;s take IT off your plate.
            </h2>
            <p className="mt-4 text-slate-400">
              Tell us where things stand today and we&apos;ll come back with a clear plan —
              no obligation.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href="tel:+14056980118"
                className="flex items-center gap-3 text-slate-200 hover:text-white transition-colors"
              >
                <span className="grid place-items-center h-10 w-10 rounded-full bg-white/5 border border-white/10">
                  <Phone size={16} />
                </span>
                (405) 698-0118
              </a>
              <a
                href="mailto:info@zukkaus.com"
                className="flex items-center gap-3 text-slate-200 hover:text-white transition-colors"
              >
                <span className="grid place-items-center h-10 w-10 rounded-full bg-white/5 border border-white/10">
                  <Mail size={16} />
                </span>
                info@zukkaus.com
              </a>
            </div>
          </div>

          {status === "success" ? (
            <div className="flex flex-col items-center justify-center text-center rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-8">
              <span className="grid place-items-center h-12 w-12 rounded-full bg-emerald-400/15 text-emerald-300">
                <Check size={22} />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">Request sent</h3>
              <p className="mt-1.5 text-sm text-slate-400">
                Thanks — we&apos;ll be in touch shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-400/50 transition-colors"
                  placeholder="Jane Smith"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-400/50 transition-colors"
                  placeholder="jane@acme.com"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400" htmlFor="company">
                  Company
                </label>
                <input
                  id="company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-400/50 transition-colors"
                  placeholder="Acme Inc."
                />
              </div>
              <div>
                <label className="text-xs text-slate-400" htmlFor="message">
                  What do you need help with?
                </label>
                <textarea
                  id="message"
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm outline-none focus:border-cyan-400/50 transition-colors resize-none"
                  placeholder="Microsoft licensing, endpoint security, AWS migration..."
                />
              </div>

              {status === "error" && (
                <p className="flex items-center gap-2 text-sm text-red-400">
                  <AlertCircle size={14} />
                  Something went wrong. Please try again or email us directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#05070d] font-medium px-6 py-3 hover:bg-slate-200 transition-colors disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Send Request"}
                {status !== "sending" && (
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

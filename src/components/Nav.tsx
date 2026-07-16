"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Zap } from "lucide-react";

const LINKS = [
  { href: "/services", label: "Services" },
  { href: "/process", label: "Process" },
  { href: "/why-us", label: "Why Zukkaus" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-[#05070d]/80 backdrop-blur-md border-b border-white/5" : ""
      }`}
    >
      <nav className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display font-semibold text-lg tracking-tight">
          <span className="grid place-items-center h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 text-[#05070d]">
            <Zap size={16} strokeWidth={2.5} />
          </span>
          zukkaus
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`transition-colors ${
                pathname === l.href ? "text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden md:inline-flex items-center rounded-full bg-white text-[#05070d] text-sm font-medium px-4 py-2 hover:bg-slate-200 transition-colors"
        >
          Get a Free Consultation
        </Link>

        <button
          aria-label="Toggle menu"
          className="md:hidden text-slate-200"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-[#05070d] border-b border-white/5 px-6 pb-6 flex flex-col gap-4">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname === l.href ? "text-white" : "text-slate-300 hover:text-white"}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex justify-center rounded-full bg-white text-[#05070d] text-sm font-medium px-4 py-2"
          >
            Get a Free Consultation
          </Link>
        </div>
      )}
    </header>
  );
}

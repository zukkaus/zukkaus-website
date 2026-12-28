import Image from "next/image";
import { Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-white/5">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
        <div className="flex items-center gap-3 font-display font-semibold text-lg text-slate-300">
          <Image src="/brand/logo-mark.png" alt="Zukkaus" width={599} height={534} className="h-[59px] w-auto" />
          Zukkaus IT
        </div>

        <div className="flex items-center gap-5">
          <a href="tel:+14056980118" className="flex items-center gap-1.5 hover:text-slate-300 transition-colors">
            <Phone size={14} />
            (405) 698-0118
          </a>
          <a href="mailto:info@zukkaus.com" className="flex items-center gap-1.5 hover:text-slate-300 transition-colors">
            <Mail size={14} />
            info@zukkaus.com
          </a>
        </div>

        <p>&copy; {new Date().getFullYear()} Zukkaus. All rights reserved.</p>
      </div>
    </footer>
  );
}

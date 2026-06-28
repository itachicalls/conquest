import { Phone, Mail } from "lucide-react";
import { SITE, NAV } from "@/lib/constants";
import { Logo } from "./Logo";
import { MountainRange } from "./MountainRange";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-ink pt-16">
      <div className="absolute inset-x-0 top-0 h-24 opacity-30">
        <MountainRange variant="background" className="h-full -scale-y-100" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10 pb-12">
          <Logo className="h-14 w-auto sm:h-16" />

          <nav className="flex flex-wrap justify-center gap-6">
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-bold uppercase tracking-widest text-white/40 transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-4">
            <a
              href={SITE.phoneHref}
              aria-label="Phone"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={SITE.emailHref}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition hover:border-gold hover:text-gold"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <p className="border-t border-white/5 py-8 text-center text-xs text-white/25">
          © {new Date().getFullYear()} {SITE.name}. Built to conquer.
        </p>
      </div>
    </footer>
  );
}

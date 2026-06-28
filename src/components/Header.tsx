"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Menu, X } from "lucide-react";
import { SITE, NAV } from "@/lib/constants";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/5 bg-void/85 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <motion.a
            href="#"
            className="group flex items-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Logo className="h-11 w-auto sm:h-12" priority compact />
          </motion.a>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.href)}
                onMouseLeave={() => setHoveredLink(null)}
                className="relative px-3 py-2 text-xs font-semibold uppercase tracking-widest text-white/70 transition-colors hover:text-gold xl:px-4 xl:text-sm"
              >
                {link.label}
                <AnimatePresence>
                  {hoveredLink === link.href && (
                    <motion.span
                      layoutId="nav-underline"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ scaleX: 0 }}
                      className="absolute bottom-0 left-4 right-4 h-0.5 origin-left bg-gradient-to-r from-gold to-blaze"
                    />
                  )}
                </AnimatePresence>
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <motion.a
              href={SITE.phoneHref}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-5 py-2.5 text-sm font-bold text-gold backdrop-blur-sm transition hover:bg-gold hover:text-void sm:inline-flex"
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </motion.a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white lg:hidden"
              aria-label="Menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-void/95 backdrop-blur-xl lg:hidden"
          >
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="flex h-full flex-col items-center justify-center px-8"
            >
              <Logo className="mb-10 h-20 w-auto" />
              {NAV.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-display py-4 text-5xl tracking-wider text-white transition hover:text-gold"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-8 w-full max-w-xs space-y-3"
              >
                <a
                  href={SITE.phoneHref}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold font-bold text-void"
                >
                  <Phone className="h-5 w-5" />
                  {SITE.phone}
                </a>
                <a
                  href={SITE.emailHref}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/20 font-bold text-white"
                >
                  <Mail className="h-5 w-5" />
                  Email Us
                </a>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

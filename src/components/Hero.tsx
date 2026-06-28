"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ArrowDown, Zap } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Logo } from "./Logo";

const words = [
  "MAKE READYS",
  "NEW BUILDS",
  "RENOVATIONS",
  "LANDSCAPING",
  "HVAC",
  "PLUMBING",
  "EVERYTHING",
];

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWordIndex((i) => (i + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/gallery/hero.jpg"
          alt="Construction site"
          fill
          priority
          className="object-cover opacity-25"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-void/80 via-void/50 to-void" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-28 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 backdrop-blur-sm"
            >
              <Zap className="h-4 w-4 text-gold" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
                Houston&apos;s Full-Service Crew
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(3rem,10vw,7rem)] leading-[0.92] tracking-wide text-white">
              <span className="block">WE</span>
              <span className="gradient-text text-glow block">CONQUER</span>
              <span className="block text-white/90">CONSTRUCTION</span>
            </h1>

            <div className="mt-5 h-10 overflow-hidden sm:h-12">
              <motion.p
                key={wordIndex}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="font-display text-xl tracking-[0.15em] text-gold sm:text-2xl"
              >
                {words[wordIndex]}
              </motion.p>
            </div>

            <p className="mt-6 max-w-lg text-base text-white/60 sm:text-lg">
              {SITE.subline} {SITE.motto}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <motion.a
                href={SITE.phoneHref}
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(251,191,36,0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex min-h-[52px] items-center gap-3 rounded-full bg-gold px-8 py-4 font-bold text-void shadow-lg shadow-gold/20"
              >
                <Phone className="h-5 w-5" />
                {SITE.phone}
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-white/20 px-8 py-4 font-bold text-white backdrop-blur-sm transition hover:border-gold hover:text-gold"
              >
                See What We Do
              </motion.a>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-12 flex flex-wrap gap-3"
            >
              {["A–Z Services", "One Crew", "Fast Turnaround", "All Trades"].map(
                (chip, i) => (
                  <motion.span
                    key={chip}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-white/45 backdrop-blur-sm"
                  >
                    {chip}
                  </motion.span>
                )
              )}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex flex-col items-center justify-center"
          >
            <div className="absolute inset-0 rounded-full bg-gold/10 blur-[80px]" />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Logo className="h-28 w-auto sm:h-36 lg:h-44" priority />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#services"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/30 hover:text-gold"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}

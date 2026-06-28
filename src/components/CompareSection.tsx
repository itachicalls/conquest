"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { COMPARE } from "@/lib/constants";

export function CompareSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
            The Difference
          </p>
          <h2 className="mt-3 font-display text-5xl tracking-wide text-white sm:text-6xl">
            US VS. THE OTHER GUYS
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-ash/50 p-8"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-white/40">
              Typical Contractor
            </p>
            <ul className="mt-6 space-y-4">
              {COMPARE.them.map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/50">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-fire" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/10 to-smoke p-8 shadow-lg shadow-gold/5"
          >
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              Conquest Construction
            </p>
            <ul className="mt-6 space-y-4">
              {COMPARE.us.map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/80">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

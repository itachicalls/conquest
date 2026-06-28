"use client";

import { motion } from "framer-motion";
import { FULL_SCOPE } from "@/lib/constants";

export function FullScope() {
  return (
    <section id="scope" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Complete Scope
          </p>
          <h2 className="mt-3 font-display text-5xl tracking-wide text-white sm:text-7xl">
            WE DO
            <span className="gradient-text"> EVERYTHING</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/50">
            If it involves building, fixing, or improving a property — it&apos;s
            on this list. One crew. One call. No runaround.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-wrap justify-center gap-3"
        >
          {FULL_SCOPE.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 10) * 0.03 }}
              whileHover={{ scale: 1.05, borderColor: "rgba(251,191,36,0.5)" }}
              className="cursor-default rounded-full border border-white/10 bg-ash/60 px-4 py-2 text-sm font-semibold text-white/70 transition"
            >
              {item}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center text-sm text-white/30"
        >
          Don&apos;t see it listed? Ask anyway — we probably do it.
        </motion.p>
      </div>
    </section>
  );
}

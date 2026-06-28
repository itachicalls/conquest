"use client";

import { motion } from "framer-motion";
import { PROCESS, STATS } from "@/lib/constants";
import { AnimatedCounter } from "./AnimatedCounter";

export function Process() {
  return (
    <section id="process" className="relative border-y border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-white/10 bg-ash/50 p-6 text-center"
            >
              <p className="font-display text-5xl gradient-text sm:text-6xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-white/40">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
            How It Works
          </p>
          <h2 className="mt-3 font-display text-5xl tracking-wide text-white sm:text-6xl">
            SIMPLE. FAST. <span className="text-glow-red text-fire">DONE.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/45">
            From first call to final walkthrough — here&apos;s exactly what
            happens when you hire Conquest.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-smoke p-8 transition hover:border-gold/30"
            >
              <p className="font-display text-6xl text-white/5 transition group-hover:text-gold/20">
                {step.step}
              </p>
              <h3 className="mt-2 font-display text-2xl tracking-wide text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">
                {step.text}
              </p>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-gold to-blaze transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  Layers,
  Zap,
  DollarSign,
  Building2,
  Home,
  Clock,
} from "lucide-react";
import { WHY_US } from "@/lib/constants";

const icons = {
  layers: Layers,
  zap: Zap,
  dollar: DollarSign,
  building: Building2,
  home: Home,
  clock: Clock,
} as const;

export function WhyConquest() {
  return (
    <section className="relative border-y border-white/5 bg-smoke/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Why Conquest
          </p>
          <h2 className="mt-3 font-display text-5xl tracking-wide text-white sm:text-6xl">
            NOT YOUR AVERAGE
            <span className="gradient-text block">CONTRACTOR</span>
          </h2>
          <p className="mt-4 text-white/50">
            Most contractors do one thing and sub out the rest. We built
            Conquest to be the one call that actually handles the whole job.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_US.map((item, i) => {
            const Icon = icons[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-white/10 bg-ash/80 p-8 transition hover:border-gold/30"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 transition group-hover:bg-gold/20">
                  <Icon className="h-6 w-6 text-gold" />
                </div>
                <h3 className="mt-5 font-display text-2xl tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

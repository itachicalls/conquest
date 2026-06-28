"use client";

import { motion } from "framer-motion";
import { INDUSTRIES, SERVICE_AREAS } from "@/lib/constants";

export function Industries() {
  return (
    <section className="relative border-y border-white/5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
              Who We Serve
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-white sm:text-5xl">
              BUILT FOR EVERY
              <span className="gradient-text block">TYPE OF CLIENT</span>
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {INDUSTRIES.map((ind, i) => (
                <motion.div
                  key={ind.name}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-xl border border-white/10 bg-smoke p-5 transition hover:border-gold/20"
                >
                  <p className="font-bold text-white">{ind.name}</p>
                  <p className="mt-1 text-sm text-white/45">{ind.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
              Service Area
            </p>
            <h2 className="mt-3 font-display text-4xl tracking-wide text-white sm:text-5xl">
              GREATER HOUSTON
              <span className="block text-white/50">& BEYOND</span>
            </h2>
            <p className="mt-4 text-white/50">
              Based in Houston, serving the entire metro and surrounding
              communities. Not sure if we cover your area? Call us.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 bg-ash px-4 py-2 text-sm font-medium text-white/60"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

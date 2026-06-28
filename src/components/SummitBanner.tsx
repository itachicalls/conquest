"use client";

import { motion } from "framer-motion";
import { Hammer } from "lucide-react";
import { SITE } from "@/lib/constants";
import { Logo } from "./Logo";

export function SummitBanner() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-blaze/5 to-fire/5" />
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[100px]" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Hammer className="mx-auto h-10 w-10 text-gold" />
          <blockquote className="mt-6 font-display text-3xl leading-tight tracking-wide text-white sm:text-5xl">
            {SITE.tagline}
          </blockquote>
          <p className="mx-auto mt-4 max-w-xl text-white/50">
            One crew. Every trade. From make readys to ground-up builds — we
            handle the whole job.
          </p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex justify-center"
          >
            <Logo className="h-16 w-auto opacity-80" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import { SITE } from "@/lib/constants";

export function MidCTA() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-blaze/10 to-fire/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.08),transparent_70%)]" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl tracking-wide text-white sm:text-6xl">
            READY TO START
            <span className="gradient-text block">YOUR PROJECT?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/50">
            Make ready, new build, full reno, emergency repair — tell us what
            you need. Same-day callbacks when we can.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <motion.a
              href={SITE.phoneHref}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex min-h-[52px] items-center gap-3 rounded-full bg-gold px-8 py-4 font-bold text-void"
            >
              <Phone className="h-5 w-5" />
              {SITE.phone}
            </motion.a>
            <motion.a
              href={SITE.emailHref}
              whileHover={{ scale: 1.05 }}
              className="inline-flex min-h-[52px] items-center gap-3 rounded-full border-2 border-white/20 px-8 py-4 font-bold text-white hover:border-gold hover:text-gold"
            >
              <Mail className="h-5 w-5" />
              Email Us
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

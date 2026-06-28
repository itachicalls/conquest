"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { SITE } from "@/lib/constants";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
              <Image
                src="/images/gallery/build.jpg"
                alt="Conquest Construction crew at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-display text-3xl text-white">BUILT DIFFERENT</p>
                <p className="mt-1 text-sm text-white/60">{SITE.location}</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-xl border border-gold/30 bg-smoke px-6 py-4 shadow-xl sm:-right-8">
              <p className="font-display text-4xl gradient-text">A–Z</p>
              <p className="text-xs font-bold uppercase tracking-widest text-white/50">
                Full Service
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
              Who We Are
            </p>
            <h2 className="mt-3 font-display text-5xl tracking-wide text-white sm:text-6xl">
              ONE CREW.
              <span className="gradient-text block">ZERO LIMITS.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/60">
              Conquest Construction isn&apos;t another contractor who subcontracts
              half the job and disappears. We&apos;re a full-service construction
              operation built for people who need everything done — fast, right,
              and without the headache of juggling five different companies.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-white/60">
              Make readys for landlords. Ground-up builds for developers.
              Kitchen rehabs for homeowners. Commercial TI for business owners.
              HVAC, plumbing, landscaping, electrical — all under one name, one
              phone number, one crew that shows up.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "Residential, commercial & multi-family",
                "Investor-friendly pricing & timelines",
                "In-house trades — no sub coordination",
                "Licensed, insured & permit-ready",
                "Emergency & scheduled work",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-white/70">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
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

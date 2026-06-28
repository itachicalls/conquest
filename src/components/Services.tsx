"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";

export function Services() {
  const [active, setActive] = useState(0);
  const service = SERVICES[active];

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
            What We Do
          </p>
          <h2 className="mt-3 font-display text-5xl tracking-wide text-white sm:text-7xl">
            THE FULL
            <span className="gradient-text"> ARSENAL</span>
          </h2>
          <p className="mt-4 max-w-xl text-white/50">
            Pick a trade. Pick all of them. One crew that shows up and finishes
            the job.
          </p>
        </motion.div>

        {/* Service tabs - scroll on mobile */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2 hide-scrollbar lg:flex-wrap lg:overflow-visible">
          {SERVICES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-all ${
                active === i
                  ? "bg-gold text-void shadow-lg shadow-gold/20"
                  : "border border-white/10 text-white/50 hover:border-white/30 hover:text-white"
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Active service showcase */}
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="grid overflow-hidden rounded-2xl border border-white/10 bg-smoke lg:grid-cols-2"
        >
          <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div
              className="absolute inset-0 opacity-40"
              style={{
                background: `linear-gradient(135deg, ${service.color}44, transparent)`,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-smoke via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-smoke" />
          </div>

          <div className="flex flex-col justify-center p-8 lg:p-12">
            <p
              className="text-xs font-bold uppercase tracking-[0.3em]"
              style={{ color: service.color }}
            >
              {service.hook}
            </p>
            <h3 className="mt-3 font-display text-4xl tracking-wide text-white sm:text-5xl">
              {service.title}
            </h3>
            <p className="mt-4 text-lg leading-relaxed text-white/60">
              {service.desc}
            </p>
            <ul className="mt-6 space-y-2.5">
              {service.details.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2 text-sm text-white/55"
                >
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: service.color }}
                  />
                  {d}
                </li>
              ))}
            </ul>
            <motion.a
              href="#contact"
              whileHover={{ x: 4 }}
              className="mt-8 inline-flex items-center gap-2 font-bold text-gold"
            >
              Let&apos;s Go <ArrowRight className="h-4 w-4" />
            </motion.a>
          </div>
        </motion.div>

        {/* Grid overview */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <motion.button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, borderColor: s.color }}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-ash p-6 text-left transition-all hover:border-gold/30"
            >
              <div
                className="absolute inset-0 opacity-0 transition group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at top left, ${s.color}15, transparent)`,
                }}
              />
              <p className="relative font-display text-2xl tracking-wide text-white">
                {s.title}
              </p>
              <p className="relative mt-1 text-sm text-white/40">{s.hook}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}

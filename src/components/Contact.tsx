"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, Flame } from "lucide-react";
import { SITE } from "@/lib/constants";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(
      `Conquest Construction — ${data.get("name")}`
    );
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nProject: ${data.get("project")}\n\n${data.get("message")}`
    );
    window.location.href = `${SITE.emailHref}?subject=${subject}&body=${body}`;
    setTimeout(() => { setLoading(false); setSent(true); }, 500);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
              Let&apos;s Build
            </p>
            <h2 className="mt-3 font-display text-5xl tracking-wide text-white sm:text-7xl">
              READY TO
              <span className="gradient-text block">CONQUER?</span>
            </h2>
            <p className="mt-6 text-lg text-white/50">
              Drop us a line. Make ready, full build, reno, emergency — tell us
              what you need. We respond same-day when possible.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                { icon: Phone, label: "Phone", value: SITE.phone, href: SITE.phoneHref },
                { icon: Mail, label: "Email", value: SITE.email, href: SITE.emailHref },
                { icon: MapPin, label: "Area", value: SITE.location },
                { icon: Clock, label: "Hours", value: "Mon–Sat · Emergency 24/7" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 4 }}
                  className="rounded-xl border border-white/10 bg-smoke p-4"
                >
                  <item.icon className="h-5 w-5 text-gold" />
                  <p className="mt-2 text-xs uppercase tracking-widest text-white/40">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a href={item.href} className="mt-0.5 block font-bold text-white hover:text-gold">
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 font-bold text-white">{item.value}</p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-smoke p-6 sm:p-8"
          >
            {sent ? (
              <div className="flex flex-col items-center py-16 text-center">
                <CheckCircle className="h-16 w-16 text-gold" />
                <p className="mt-4 font-display text-3xl text-white">LET&apos;S GO!</p>
                <p className="mt-2 text-white/50">Email opening — we&apos;ll be in touch.</p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm font-bold text-gold"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-white/40">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    className="mt-2 w-full rounded-lg border border-white/10 bg-void px-4 py-3 text-white outline-none focus:border-gold"
                    placeholder="Who are we building for?"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-white/40">
                    Phone *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    className="mt-2 w-full rounded-lg border border-white/10 bg-void px-4 py-3 text-white outline-none focus:border-gold"
                    placeholder="832-555-0100"
                  />
                </div>
                <div>
                  <label htmlFor="project" className="text-xs font-bold uppercase tracking-widest text-white/40">
                    Project Type
                  </label>
                  <select
                    id="project"
                    name="project"
                    className="mt-2 w-full rounded-lg border border-white/10 bg-void px-4 py-3 text-white outline-none focus:border-gold"
                  >
                    <option value="">What do you need?</option>
                    <option>Make Ready</option>
                    <option>New Build</option>
                    <option>Renovation</option>
                    <option>Landscaping</option>
                    <option>HVAC</option>
                    <option>Plumbing</option>
                    <option>Commercial</option>
                    <option>Everything / Full Project</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-white/40">
                    Tell Us Everything *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-void px-4 py-3 text-white outline-none focus:border-gold"
                    placeholder="Scope, timeline, location — lay it on us..."
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold font-bold text-void disabled:opacity-60"
                >
                  {loading ? "Sending..." : (
                    <>
                      <Flame className="h-4 w-4" /> Send It
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

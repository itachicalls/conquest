"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Expand } from "lucide-react";
import { GALLERY } from "@/lib/constants";

export function WorkGallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">
              The Work
            </p>
            <h2 className="mt-3 font-display text-5xl tracking-wide text-white sm:text-7xl">
              BUILT DIFFERENT
            </h2>
          </div>
          <p className="max-w-xs text-sm text-white/40">
            Tap any shot to expand. This is the energy we bring to every job.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
          {GALLERY.map((item, i) => (
            <motion.button
              key={item.src}
              type="button"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelected(i)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl"
            >
              <div className={`relative w-full ${i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent opacity-60 transition group-hover:opacity-90" />
                <div className="absolute inset-0 flex items-end justify-between p-4">
                  <span className="rounded-full bg-gold/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-void">
                    {item.tag}
                  </span>
                  <Expand className="h-5 w-5 text-white opacity-0 transition group-hover:opacity-100" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-void/95 p-4 backdrop-blur-xl"
            onClick={() => setSelected(null)}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video">
                <Image
                  src={GALLERY[selected].src}
                  alt={GALLERY[selected].alt}
                  fill
                  className="object-cover"
                  sizes="90vw"
                />
              </div>
              <div className="bg-smoke p-4">
                <p className="font-display text-2xl text-gold">
                  {GALLERY[selected].tag}
                </p>
                <p className="text-white/50">{GALLERY[selected].alt}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

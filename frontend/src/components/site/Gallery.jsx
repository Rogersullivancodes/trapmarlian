import React from "react";
import { motion } from "framer-motion";
import { ARTIST } from "../../data/artist";

export default function Gallery() {
  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative bg-[#050505] py-24 md:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="mb-12">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-blood">
            / 05 — Visuals
          </span>
          <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tighter leading-[0.85] text-white">
            From the <span className="text-blood">archives.</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {ARTIST.gallery.map((src, i) => (
            <motion.figure
              key={src + i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06 }}
              className={`relative overflow-hidden ${
                i % 5 === 0 ? "row-span-2 aspect-[3/5]" : "aspect-square"
              }`}
              data-testid={`gallery-tile-${i}`}
            >
              <img
                src={src}
                alt={`gallery-${i}`}
                className="absolute inset-0 w-full h-full object-cover img-grayscale transition-transform duration-1000 hover:scale-110"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

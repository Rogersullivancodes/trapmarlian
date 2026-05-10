import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, ArrowUpRight } from "@phosphor-icons/react";
import { ARTIST } from "../../data/artist";

export default function Merch() {
  return (
    <section
      id="merch"
      data-testid="merch-section"
      className="relative bg-[#0a0a0a] border-t border-white/5 py-24 md:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-blood">
              / 06 — Merch
            </span>
            <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tighter leading-[0.85] text-white">
              Wear the <span className="text-blood">noise.</span>
            </h2>
          </div>
          <a
            href="#contact"
            data-testid="merch-shop-all-btn"
            className="self-start md:self-end inline-flex items-center gap-2 px-5 py-3 border border-white/30 hover:bg-white hover:text-black transition-colors font-mono text-[11px] uppercase tracking-[0.25em]"
          >
            <ShoppingBag size={16} /> Shop All
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
          {ARTIST.merch.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: i * 0.08 }}
              className="group bg-[#0a0a0a]"
              data-testid={`merch-item-${i}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={m.img}
                  alt={m.name}
                  className="absolute inset-0 w-full h-full object-cover img-grayscale transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <button className="absolute bottom-4 left-4 right-4 bg-white text-black font-mono text-[11px] uppercase tracking-[0.25em] py-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  Add to bag <ArrowUpRight size={14} />
                </button>
              </div>
              <div className="p-5 flex items-center justify-between">
                <h3 className="font-display text-2xl tracking-tighter text-white">{m.name}</h3>
                <span className="font-mono text-sm text-blood">{m.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import { ARTIST } from "../../data/artist";

export default function Tour() {
  return (
    <section
      id="tour"
      data-testid="tour-section"
      className="relative bg-[#0a0a0a] border-t border-white/5 py-24 md:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-blood">
              / 04 — Tour
            </span>
            <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tighter leading-[0.85] text-white">
              On the <span className="text-blood">road.</span>
            </h2>
          </div>
          <p className="max-w-md font-mono text-sm text-white/60">
            New dates announced every season. Tickets drop early to the mailing list.
          </p>
        </div>

        <ul className="border-t border-white/10">
          {ARTIST.shows.map((s, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group border-b border-white/10"
              data-testid={`tour-row-${i}`}
            >
              <a
                href="#contact"
                className="grid grid-cols-12 items-center gap-3 py-6 hover:bg-blood/10 transition-colors px-2"
              >
                <span className="col-span-3 font-display text-2xl md:text-3xl tracking-tighter text-white">
                  {s.date}
                </span>
                <span className="col-span-3 font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-white/80">
                  {s.city}
                </span>
                <span className="col-span-4 hidden md:block font-mono text-xs text-white/50 truncate">
                  {s.venue}
                </span>
                <span className="col-span-2 flex justify-end">
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] border ${
                      s.status === "Tickets"
                        ? "border-blood text-white bg-blood group-hover:bg-blood-hover"
                        : "border-white/30 text-white/70"
                    }`}
                  >
                    {s.status} <ArrowUpRight size={12} />
                  </span>
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, PlayCircle } from "@phosphor-icons/react";

const HERO_BG =
  "https://images.unsplash.com/photo-1672874926745-6ba2a12c2869?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=2400";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* Slow Ken Burns / dynamic banner */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 ken-burns bg-cover bg-center"
          style={{ backgroundImage: `url('${HERO_BG}')` }}
          data-testid="hero-banner-image"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/55 to-black" />
        {/* Side red bar accent */}
        <div className="absolute left-0 top-0 bottom-0 w-1 md:w-2 bg-blood/80" />
        <div className="absolute inset-0 stripes opacity-20" />
      </div>

      {/* Top labels */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 pt-28 md:pt-32 flex items-start justify-between text-[10px] md:text-xs font-mono uppercase tracking-[0.3em] text-white/60">
        <div className="flex flex-col gap-1">
          <span>EST. 2020</span>
          <span className="text-blood">// AGRABAH</span>
        </div>
        <div className="hidden md:flex flex-col items-end gap-1">
          <span>LAGOS · WORLDWIDE</span>
          <span>TRAP / AFRO / ALT</span>
        </div>
      </div>

      {/* Main name */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 mt-10 md:mt-20">
        <h1
          className="font-display leading-[0.82] tracking-tighter text-[18vw] md:text-[16vw] lg:text-[14vw] text-white"
          data-testid="hero-artist-name"
        >
          <span className="mask-line block"><span>TRAP</span></span>
          <span className="mask-line delay-1 block text-blood">
            <span>MARL</span>
          </span>
          <span className="mask-line delay-2 block">
            <span>IAN.</span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.9 }}
          className="mt-6 md:mt-10 max-w-xl text-sm md:text-base font-mono text-white/70 leading-relaxed"
          data-testid="hero-tagline"
        >
          Concrete poetry from the underground — trap, afro and alt records cut
          for the after-hours. New single{" "}
          <span className="text-white">"Run up the south"</span> out now.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            href="#music"
            data-testid="hero-listen-btn"
            className="group inline-flex items-center gap-3 bg-blood hover:bg-blood-hover px-6 py-3 text-[11px] font-mono uppercase tracking-[0.25em] text-white transition-colors"
          >
            <PlayCircle size={18} weight="fill" />
            Listen Now
          </a>
          <a
            href="#tour"
            data-testid="hero-tour-btn"
            className="inline-flex items-center gap-3 border border-white/30 px-6 py-3 text-[11px] font-mono uppercase tracking-[0.25em] text-white hover:bg-white hover:text-black transition-colors"
          >
            Tour Dates
          </a>
        </motion.div>
      </div>

      {/* Bottom side meta */}
      <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between text-[10px] md:text-xs font-mono uppercase tracking-[0.3em] text-white/50">
        <motion.a
          href="#about"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.6 }}
          className="flex items-center gap-2 hover:text-white"
          data-testid="hero-scroll-indicator"
        >
          <ArrowDown size={14} className="animate-bounce" />
          Scroll
        </motion.a>
        <span className="hidden md:inline">© {new Date().getFullYear()} TRAPMARLIAN — ALL RIGHTS RESERVED</span>
        <span>NOW PLAYING / RUN UP THE SOUTH</span>
      </div>
    </section>
  );
}

import React from "react";
import { motion } from "framer-motion";
import { ARTIST } from "../../data/artist";

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

const PORTRAIT =
  "https://images.pexels.com/photos/27092707/pexels-photo-27092707.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1100&w=900";

export default function About() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative bg-[#050505] py-24 md:py-32 lg:py-40"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        {/* Image side */}
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="lg:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-neutral-900">
            <img
              src={PORTRAIT}
              alt="Trapmarlian portrait"
              className="absolute inset-0 w-full h-full object-cover img-grayscale"
              data-testid="about-portrait"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
            <div className="absolute -bottom-3 -right-3 bg-blood text-white px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em]">
              EST. 2020
            </div>
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
            // PORTRAIT — THE ARTIST IN HIS OWN ELEMENT
          </p>
        </motion.div>

        {/* Text side */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-blood">
              / 01 — Bio
            </span>
            <h2
              className="mt-4 font-display text-5xl md:text-6xl lg:text-7xl tracking-tighter leading-[0.85] text-white"
              data-testid="about-heading"
            >
              The voice <br />
              behind the <span className="text-blood">noise.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.15 }}
            className="mt-8 max-w-xl space-y-5 font-mono text-sm md:text-base text-white/75 leading-relaxed"
          >
            {ARTIST.bio_lines.map((line, i) => (
              <p key={i} data-testid={`about-bio-${i}`}>
                {line}
              </p>
            ))}
          </motion.div>

          <motion.dl
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.3 }}
            className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl border-t border-white/10 pt-6"
          >
            {ARTIST.facts.map((f) => (
              <div key={f.k} data-testid={`fact-${f.k.toLowerCase()}`}>
                <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                  {f.k}
                </dt>
                <dd className="mt-1 font-mono text-sm text-white">{f.v}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}

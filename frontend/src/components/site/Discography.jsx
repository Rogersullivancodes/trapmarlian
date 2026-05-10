import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MusicNotes } from "@phosphor-icons/react";
import { ARTIST } from "../../data/artist";

export default function Discography() {
  return (
    <section
      id="music"
      data-testid="discography-section"
      className="relative bg-[#0a0a0a] border-t border-white/5 py-24 md:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-blood">
              / 02 — Discography
            </span>
            <h2
              className="mt-4 font-display text-5xl md:text-7xl lg:text-8xl tracking-tighter leading-[0.85] text-white"
              data-testid="discography-heading"
            >
              The <span className="text-blood">catalog.</span>
            </h2>
          </div>
          <p className="max-w-md font-mono text-sm text-white/60">
            Singles, EPs and full projects — released across Apple Music, Audiomack and Shazam.
            Hover any release to stream.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-white/10">
          {ARTIST.releases.map((r, i) => (
            <motion.a
              key={r.title + i}
              href={ARTIST.links.apple_music}
              target="_blank"
              rel="noreferrer"
              data-testid={`release-${r.title.toLowerCase().replace(/\s+/g, "-")}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="group relative bg-[#0a0a0a] aspect-square overflow-hidden block"
            >
              <img
                src={r.cover}
                alt={r.title}
                className="absolute inset-0 w-full h-full object-cover img-grayscale transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

              {/* Top meta */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-white/80">
                <span className="bg-black/60 px-2 py-1 border border-white/10">{r.type}</span>
                <span>{r.year}</span>
              </div>

              {/* Bottom title */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-display text-3xl md:text-4xl tracking-tighter text-white leading-none">
                  {r.title}
                </h3>
                {r.meta ? (
                  <p className="mt-1 font-mono text-[11px] text-white/60 line-clamp-1">{r.meta}</p>
                ) : null}
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-blood/0 group-hover:bg-blood/85 transition-colors duration-500 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.3em] text-white">
                  <MusicNotes size={18} weight="fill" /> Stream Now <ArrowUpRight size={16} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Spotify embed */}
        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
              / FEATURED — LATEST DROP
            </span>
            <div className="mt-3 border border-white/10 bg-black p-3" data-testid="spotify-embed">
              <iframe
                style={{ borderRadius: 0 }}
                src="https://open.spotify.com/embed/search/trapmarlian?utm_source=generator&theme=0"
                width="100%"
                height="380"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Trapmarlian on Spotify"
              />
            </div>
          </div>

          <div className="border border-white/10 p-6 flex flex-col justify-between bg-[#080808]">
            <div>
              <h3 className="font-display text-3xl tracking-tighter text-white">Listen everywhere.</h3>
              <p className="mt-3 font-mono text-sm text-white/60">
                Records available on every major platform — pick yours.
              </p>
            </div>
            <ul className="mt-6 grid gap-2 font-mono text-xs uppercase tracking-[0.25em]">
              {[
                ["Apple Music", ARTIST.links.apple_music],
                ["Audiomack", ARTIST.links.audiomack],
                ["Shazam", ARTIST.links.shazam],
                ["Spotify", ARTIST.links.spotify],
                ["YouTube", ARTIST.links.youtube],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    data-testid={`platform-link-${label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="flex items-center justify-between border-b border-white/10 py-2 text-white/80 hover:text-blood"
                  >
                    <span>{label}</span>
                    <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

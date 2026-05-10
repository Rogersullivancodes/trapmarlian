import React, { useState } from "react";
import { motion } from "framer-motion";
import { PlayCircle } from "@phosphor-icons/react";
import { ARTIST } from "../../data/artist";

export default function Videos() {
  const [active, setActive] = useState(0);
  const v = ARTIST.videos[active];

  return (
    <section
      id="videos"
      data-testid="videos-section"
      className="relative bg-[#050505] py-24 md:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-blood">
              / 03 — Videos
            </span>
            <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tighter leading-[0.85] text-white">
              On <span className="text-blood">camera.</span>
            </h2>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="aspect-video w-full bg-black border border-white/10"
          data-testid="videos-main-player"
        >
          <iframe
            key={v.id}
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${v.id}?rel=0&modestbranding=1`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </motion.div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
          {ARTIST.videos.map((video, i) => (
            <button
              key={video.id}
              onClick={() => setActive(i)}
              data-testid={`video-thumb-${i}`}
              className={`group relative aspect-video overflow-hidden border ${
                i === active ? "border-blood" : "border-white/10"
              }`}
            >
              <img
                src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.title}
                className="w-full h-full object-cover img-grayscale"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <PlayCircle size={48} weight="fill" className="text-white drop-shadow-lg" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white text-left line-clamp-1">
                  {video.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

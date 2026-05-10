import React from "react";
import { InstagramLogo, TwitterLogo, YoutubeLogo, SpotifyLogo, AppleLogo } from "@phosphor-icons/react";
import { ARTIST } from "../../data/artist";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-black border-t border-white/10 pt-20 pb-10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <h2 className="font-display text-[20vw] md:text-[16vw] leading-[0.85] tracking-tighter text-white/95">
          BOOK·<span className="text-blood">ING</span>
        </h2>
        <div className="mt-10 grid md:grid-cols-3 gap-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
              Worldwide bookings
            </p>
            <a
              href="mailto:bookings@trapmarlian.com"
              className="mt-2 block font-display text-3xl md:text-4xl tracking-tighter text-white link-underline"
            >
              bookings@trapmarlian.com
            </a>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Follow</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs uppercase tracking-[0.25em]">
              <li>
                <a href={ARTIST.links.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white/80 hover:text-blood">
                  <InstagramLogo size={16} /> Instagram
                </a>
              </li>
              <li>
                <a href={ARTIST.links.twitter} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white/80 hover:text-blood">
                  <TwitterLogo size={16} /> X / Twitter
                </a>
              </li>
              <li>
                <a href={ARTIST.links.youtube} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white/80 hover:text-blood">
                  <YoutubeLogo size={16} /> YouTube
                </a>
              </li>
              <li>
                <a href={ARTIST.links.spotify} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white/80 hover:text-blood">
                  <SpotifyLogo size={16} /> Spotify
                </a>
              </li>
              <li>
                <a href={ARTIST.links.apple_music} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white/80 hover:text-blood">
                  <AppleLogo size={16} /> Apple Music
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Sitemap</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 font-mono text-xs uppercase tracking-[0.25em]">
              {[
                ["Bio", "#about"],
                ["Music", "#music"],
                ["Videos", "#videos"],
                ["Tour", "#tour"],
                ["Gallery", "#gallery"],
                ["Merch", "#merch"],
                ["Contact", "#contact"],
              ].map(([l, h]) => (
                <li key={l}>
                  <a href={h} className="text-white/80 hover:text-blood">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
          <span>© {new Date().getFullYear()} TRAPMARLIAN — AGRABAH COLLECTIVE</span>
          <span>SITE BUILT FOR THE AFTER-HOURS</span>
        </div>
      </div>
    </footer>
  );
}

import React from "react";
import Marquee from "react-fast-marquee";

const items = [
  "TRAPMARLIAN",
  "AGRABAH",
  "RUN UP THE SOUTH",
  "TREAZONSZN",
  "RACOON CITY",
  "HEARTS ON ICE",
  "SOBER",
  "LETHAL",
  "PAROXYSM",
  "NUMB",
];

export default function MarqueeStrip({ reverse = false }) {
  return (
    <div
      data-testid="marquee-strip"
      className="border-y border-white/10 bg-black overflow-hidden"
    >
      <Marquee speed={48} gradient={false} direction={reverse ? "right" : "left"}>
        <div className="py-5 md:py-7 flex items-center">
          {items.concat(items).map((t, i) => (
            <span
              key={i}
              className="font-display text-4xl md:text-6xl lg:text-7xl tracking-tighter text-white/85 dot pl-2"
            >
              {t}
            </span>
          ))}
        </div>
      </Marquee>
    </div>
  );
}

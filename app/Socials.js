"use client";

import { useState } from "react";
import { YOUTUBE_URL, INSTAGRAM_URL, external, YouTubeIcon, InstagramIcon, youtubeBg, instagramBg } from "./socialLinks";

const tabs = ["YouTube", "Instagram Shorts", "Instagram Reels"];
// Relative card sizes (width % of row, aspect ratio w/h) taken from the design.
const cards = [
  { w: 12.8, r: 156 / 254 },
  { w: 14, r: 172 / 280 },
  { w: 16, r: 197 / 320 },
  { w: 16, r: 196 / 360 },
  { w: 14.3, r: 176 / 286 },
  { w: 12.8, r: 156 / 250 },
];

export default function Socials() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-[#ddd6cd] pb-10 pt-7 font-[family-name:var(--nf-montserrat)]">
      <h2 className="mb-[22px] text-center text-[clamp(1.6rem,2.4vw,2.2rem)] font-bold text-[#04343f]">Socials</h2>

      <div
        role="tablist"
        className="mx-auto mb-7 flex w-fit max-w-[calc(100%-32px)] gap-1.5 max-[600px]:w-[calc(100%-32px)] max-[600px]:justify-between max-[600px]:px-2 overflow-x-auto rounded-[4px_28px_4px_28px] bg-white px-3.5 py-2 shadow-[0_1px_3px_rgba(0,0,0,.1)]"
      >
        {tabs.map((t, i) => (
          <button
            key={t}
            role="tab"
            aria-selected={active === i}
            onClick={() => setActive(i)}
            className={`min-h-10 whitespace-nowrap rounded-full px-[30px] py-2 text-[.68rem] max-[600px]:px-2.5 max-[600px]:text-[.6rem] font-bold uppercase tracking-[.03em] text-[#04343f] transition duration-200 ${
              active === i ? "bg-[#fbb800]" : "hover:bg-[#fbb800]/25"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mx-auto flex w-[96%] items-center justify-center gap-[1.2%] max-[900px]:w-full max-[900px]:snap-x max-[900px]:snap-mandatory max-[900px]:justify-start max-[900px]:gap-3 max-[900px]:overflow-x-auto max-[900px]:px-4">
        {cards.map((c, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${active}-${i}`}
            src={`/social-${i + 1}.png`}
            alt=""
            data-reveal
            style={{ "--w": `${c.w}%`, aspectRatio: c.r }}
            className="w-[var(--w)] max-w-none shrink-0 grow-0 basis-[var(--w)] rounded-[clamp(14px,2.3vw,28px)] bg-[#c9c1b5] object-cover transition duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_16px_30px_rgba(0,0,0,.28)] max-[900px]:w-[150px] max-[900px]:basis-[150px] max-[900px]:snap-center max-[900px]:rounded-[22px]"
          />
        ))}
      </div>

      {/* Each tab leads to its own channel */}
      <div className="mt-8 text-center">
        <a
          href={active === 0 ? YOUTUBE_URL : INSTAGRAM_URL}
          {...external}
          className={`inline-flex min-h-12 items-center gap-3 rounded-[14px_0_14px_0] px-7 text-[.72rem] font-bold uppercase tracking-[.06em] text-white shadow-[0_8px_18px_rgba(0,0,0,.2)] transition duration-200 hover:-translate-y-0.5 ${active === 0 ? youtubeBg : instagramBg}`}
        >
          {active === 0 ? <YouTubeIcon className="size-5" /> : <InstagramIcon className="size-5" />}
          {active === 0 ? "Watch on YouTube" : "Follow on Instagram"}
        </a>
      </div>
    </section>
  );
}

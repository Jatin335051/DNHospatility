"use client";

import { useRef, useState } from "react";
import { Pacifico } from "next/font/google";
import Squiggle from "../Squiggle";
import CountUp from "../CountUp";
import {
  YOUTUBE_URL, INSTAGRAM_URL, SPOTIFY_URL, SUBSCRIBE_URL, external,
  YouTubeIcon, InstagramIcon, SpotifyIcon, youtubeBg, instagramBg, spotifyBg,
} from "../socialLinks";
import { stats, featured, reels, videos, podcasts, gallery } from "./hubData";

const script = Pacifico({ subsets: ["latin"], weight: "400" });

const tabs = [
  { id: "all", label: "All" },
  { id: "reels", label: "Instagram Reels" },
  { id: "videos", label: "YouTube Videos" },
  { id: "podcasts", label: "Podcasts" },
];

const statIcons = {
  ig: <InstagramIcon className="size-6" />,
  yt: <YouTubeIcon className="size-6" />,
  play: <svg viewBox="0 0 24 24" className="size-6" fill="#fff" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>,
  mic: <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></svg>,
};

function PlayBadge({ className = "size-12" }) {
  return (
    <span className={`flex items-center justify-center rounded-full bg-white/90 text-[#04303a] shadow-lg transition duration-300 group-hover:scale-110 group-hover:bg-[#fbb800] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="size-[45%] translate-x-px" fill="currentColor"><path d="M7 4l13 8-13 8z" /></svg>
    </span>
  );
}

function SectionHead({ title, href, label }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold text-[#04343f]">{title}</h2>
        <Squiggle className="w-28 text-[2.2rem]" />
      </div>
      {href && (
        <a href={href} {...external} className="inline-flex min-h-11 items-center gap-1 text-[.75rem] font-bold uppercase tracking-[.06em] text-[#f93822] hover:underline">
          {label} <span aria-hidden="true">⟶</span>
        </a>
      )}
    </div>
  );
}

// A row that scrolls sideways, with a button for people using a mouse.
function Row({ children, itemClass }) {
  const row = useRef(null);
  return (
    <div className="relative">
      <ul ref={row} className="flex snap-x snap-mandatory gap-4 -mb-5 -mt-3 overflow-x-auto scroll-pl-1 px-1 pb-9 pt-3 [scrollbar-width:none]">
        {children.map((c, i) => (
          <li key={i} className={`shrink-0 snap-start ${itemClass}`}>{c}</li>
        ))}
      </ul>
      <button
        onClick={() => row.current.scrollBy({ left: row.current.clientWidth * 0.8, behavior: "smooth" })}
        aria-label="Scroll right"
        className="absolute right-1 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xl text-[#04303a] shadow-[0_6px_16px_rgba(0,0,0,.25)] transition hover:bg-[#fbb800] pointer-fine:flex"
      >
        ›
      </button>
    </div>
  );
}

export default function SocialHub() {
  const [tab, setTab] = useState("all");
  const show = (...ids) => tab === "all" || ids.includes(tab);

  return (
    <div className="font-[family-name:var(--nf-poppins)]">
      {/* Header */}
      <section className="relative isolate overflow-hidden bg-[#2a1d12] bg-[url('/partner-bg.webp')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,48,58,.96),rgba(4,48,58,.78)_55%,rgba(4,48,58,.5))]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1300px] px-[6%] pb-28 pt-[clamp(44px,6vw,80px)] max-[600px]:px-5 max-[600px]:pb-24">
          <p className="inline-block rounded-[14px_0_14px_0] bg-white px-4 py-2 text-[.68rem] font-semibold uppercase tracking-[.16em] text-[#04303a]">Welcome to DN Hospitality</p>
          <h1 className="mt-4 text-[clamp(2.2rem,5vw,4.4rem)] font-semibold leading-[1.1] text-white">
            Social Media{" "}
            <span className="relative inline-block text-[#fbb800]">
              Hub
              <Squiggle color="#f93822" className="absolute inset-x-0 top-[96%] w-full" />
            </span>
          </h1>
          <p className="mt-4 max-w-[480px] text-[.95rem] leading-relaxed text-white/85">Watch our latest reels, videos, podcasts and brand stories.</p>
          <div className="mt-6 flex gap-3">
            <a href={INSTAGRAM_URL} {...external} aria-label="Instagram (opens in a new tab)" className={`flex size-12 items-center justify-center rounded-full transition hover:-translate-y-0.5 hover:scale-110 ${instagramBg}`}><InstagramIcon className="size-6" /></a>
            <a href={YOUTUBE_URL} {...external} aria-label="YouTube (opens in a new tab)" className={`flex size-12 items-center justify-center rounded-full transition hover:-translate-y-0.5 hover:scale-110 ${youtubeBg}`}><YouTubeIcon className="size-6" /></a>
            {SPOTIFY_URL && <a href={SPOTIFY_URL} {...external} aria-label="Spotify (opens in a new tab)" className={`flex size-12 items-center justify-center rounded-full transition hover:-translate-y-0.5 hover:scale-110 ${spotifyBg}`}><SpotifyIcon className="size-7" /></a>}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="relative z-10 mx-auto -mt-14 grid w-[88%] max-w-[1150px] grid-cols-4 gap-4 rounded-[8px_44px_8px_44px] border-t-4 border-[#fbb800] bg-white p-5 shadow-[0_18px_40px_rgba(4,52,63,.18)] max-[900px]:grid-cols-2 max-[600px]:-mt-12 max-[600px]:w-[calc(100%-32px)] max-[600px]:gap-3 max-[600px]:p-4">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-3">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full max-[600px]:size-10" style={{ background: s.color }}>{statIcons[s.icon]}</span>
            <span>
              <strong className="block text-[clamp(1.2rem,1.8vw,1.6rem)] font-semibold leading-tight text-[#04343f]"><CountUp value={s.value} /></strong>
              <span className="block text-[.72rem] leading-tight text-[#5d7b86]">{s.label}</span>
            </span>
          </div>
        ))}
      </section>

      {/* Tabs */}
      <div role="tablist" aria-label="Content type" className="mx-auto mt-8 flex w-fit max-w-[calc(100%-32px)] gap-1.5 rounded-full bg-white p-1.5 shadow-[0_2px_8px_rgba(0,0,0,.1)] max-[640px]:grid max-[640px]:w-[calc(100%-32px)] max-[640px]:grid-cols-2 max-[640px]:rounded-[24px]">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`min-h-11 whitespace-nowrap rounded-full px-6 text-[.72rem] font-bold uppercase tracking-[.03em] text-[#04343f] transition duration-200 max-[640px]:px-3 ${tab === t.id ? "bg-[#fbb800]" : "hover:bg-[#fbb800]/25"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mx-auto grid max-w-[1250px] grid-cols-[minmax(0,1fr)] gap-14 px-[5%] pb-16 pt-12 max-[600px]:gap-10 max-[600px]:px-4">
        {/* Featured video */}
        {show("videos") && (
          <section className="grid grid-cols-[.8fr_1.6fr] items-center gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-5">
            <div>
              <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] font-semibold text-[#04343f]">Featured Video</h2>
              <Squiggle className="w-32 text-[2.2rem]" />
              <p className="mt-3 text-[.9rem] leading-relaxed text-[#5d7b86]">Watch our most popular videos, recipes, behind the scenes stories and much more.</p>
              <a href={YOUTUBE_URL} {...external} className="mt-5 inline-flex min-h-12 items-center gap-3 rounded-[14px_0_14px_0] bg-[#f93822] px-7 text-[.75rem] font-bold uppercase tracking-[.06em] text-white transition hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(249,56,34,.4)]">
                Watch now <span aria-hidden="true">⟶</span>
              </a>
            </div>
            <a href={YOUTUBE_URL} {...external} aria-label={`${featured.title}: watch on YouTube (opens in a new tab)`} className="group relative block aspect-[16/8] overflow-hidden rounded-[8px_64px_8px_64px] shadow-[0_18px_40px_rgba(4,52,63,.25)] max-[600px]:aspect-[16/10] max-[600px]:rounded-[8px_40px_8px_40px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={featured.img} alt="" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.1),rgba(4,48,58,.85))]" />
              <span className="absolute left-5 top-5 rounded-[8px_0_8px_0] bg-[#f93822] px-3 py-1 text-[.65rem] font-bold uppercase tracking-[.1em] text-white">Featured</span>
              <span className="absolute inset-0 flex items-center justify-center"><PlayBadge className="size-20 max-[600px]:size-14" /></span>
              <span className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3 text-white">
                <span>
                  <span className="block text-[clamp(1.1rem,2vw,1.6rem)] font-semibold">{featured.title}</span>
                  <span className="block text-[.75rem] text-white/80">{featured.meta}</span>
                </span>
                <span className="rounded bg-black/70 px-2 py-0.5 text-[.7rem]">{featured.duration}</span>
              </span>
            </a>
          </section>
        )}

        {/* Reels */}
        {show("reels") && (
          <section>
            <SectionHead title="Instagram Reels" href={INSTAGRAM_URL} label="View all" />
            <Row itemClass="w-[170px] max-[600px]:w-[140px]">
              {reels.map((r, i) => (
                <a key={i} href={INSTAGRAM_URL} {...external} aria-label={`Reel ${i + 1}, ${r.views} views: open on Instagram (opens in a new tab)`} className="group relative block aspect-[9/16] overflow-hidden rounded-[6px_32px_6px_32px] bg-[#04303a] shadow-[0_8px_20px_rgba(4,52,63,.18)] transition duration-300 hover:-translate-y-1.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.img} alt="" className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(0,0,0,.7))]" />
                  <span className="absolute inset-0 flex items-center justify-center"><PlayBadge className="size-11" /></span>
                  <span className="absolute bottom-3 left-3 flex items-center gap-1 text-[.72rem] font-semibold text-white">
                    <svg viewBox="0 0 24 24" className="size-3" fill="#fff" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>{r.views}
                  </span>
                </a>
              ))}
            </Row>
          </section>
        )}

        {/* Videos */}
        {show("videos") && (
          <section>
            <SectionHead title="YouTube Videos" href={YOUTUBE_URL} label="View all" />
            <Row itemClass="w-[280px] max-[600px]:w-[230px]">
              {videos.map((v) => (
                <a key={v.title} href={YOUTUBE_URL} {...external} className="group block overflow-hidden rounded-[6px_32px_6px_32px] bg-white shadow-[0_8px_20px_rgba(4,52,63,.1)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(4,52,63,.2)]">
                  <span className="relative block aspect-video overflow-hidden bg-[#04303a]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={v.img} alt="" className="size-full object-cover transition duration-500 group-hover:scale-110" />
                    <span className="absolute inset-0 flex items-center justify-center"><PlayBadge className="size-11" /></span>
                    <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 text-[.65rem] text-white">{v.duration}</span>
                  </span>
                  <span className="block p-4">
                    <span className="block text-[.9rem] font-semibold text-[#04343f]">{v.title}</span>
                    <span className="mt-1 block text-[.72rem] text-[#777]">{v.meta}</span>
                  </span>
                </a>
              ))}
            </Row>
          </section>
        )}

        {/* Podcasts */}
        {show("podcasts") && (
          <section>
            <SectionHead title="Podcasts" href={SPOTIFY_URL || undefined} label="View all" />
            <Row itemClass="w-[280px] max-[600px]:w-[240px]">
              {podcasts.map((p) => {
                const Tag = SPOTIFY_URL ? "a" : "div";
                return (
                  <Tag key={p.title} {...(SPOTIFY_URL ? { href: SPOTIFY_URL, ...external } : {})} className="group relative flex h-full min-h-[150px] overflow-hidden rounded-[6px_32px_6px_32px] bg-[#04303a] text-white shadow-[0_8px_20px_rgba(4,52,63,.2)] transition duration-300 hover:-translate-y-1.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.img} alt="" className="absolute inset-0 size-full object-cover opacity-35 transition duration-500 group-hover:scale-110" />
                    <span className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,48,58,.95),rgba(4,48,58,.55))]" />
                    <span className="relative flex flex-col justify-between p-5">
                      <span>
                        <span className="block text-[.62rem] font-semibold uppercase tracking-[.14em] text-[#fbb800]">Podcast</span>
                        <span className="mt-1 block text-[1rem] font-semibold leading-snug">{p.title}</span>
                        <span className="mt-1 block text-[.75rem] text-white/75">{p.text}</span>
                      </span>
                      <span className="mt-3 flex items-center gap-2 text-[.72rem] font-semibold text-[#fbb800]">
                        <PlayBadge className="size-8" /> {p.duration}
                      </span>
                    </span>
                  </Tag>
                );
              })}
            </Row>
            {!SPOTIFY_URL && <p className="mt-2 text-[.78rem] text-[#777]">Episodes are coming to Spotify soon.</p>}
          </section>
        )}

        {/* Gallery */}
        {show("reels") && (
          <section>
            <SectionHead title="From Our Socials" href={INSTAGRAM_URL} label="View all" />
            <Row itemClass="size-[150px] max-[600px]:size-[120px]">
              {gallery.map((g, i) => (
                <a key={i} href={INSTAGRAM_URL} {...external} aria-label="Open our Instagram (opens in a new tab)" className="group block size-full overflow-hidden rounded-[6px_28px_6px_28px] shadow-[0_6px_16px_rgba(4,52,63,.15)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g} alt="" className="size-full object-cover transition duration-500 group-hover:scale-110" />
                </a>
              ))}
            </Row>
          </section>
        )}
      </div>

      {/* Stay connected */}
      <section className="mx-auto mb-16 flex w-[88%] max-w-[1150px] flex-wrap items-center justify-between gap-6 rounded-[8px_56px_8px_56px] bg-[#04303a] p-8 text-white shadow-[0_18px_40px_rgba(4,52,63,.25)] max-[600px]:mb-10 max-[600px]:w-[calc(100%-32px)] max-[600px]:rounded-[8px_36px_8px_36px] max-[600px]:p-6">
        <div className="flex items-center gap-4">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#fbb800] text-[#04303a]" aria-hidden="true">
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0112 0c0 7 3 8 3 8H3s3-1 3-8ZM10 20a2 2 0 004 0" /></svg>
          </span>
          <div>
            <h2 className={`${script.className} text-[1.5rem] text-[#fbb800]`}>Stay connected</h2>
            <p className="text-[.85rem] text-white/80">Follow us on our social media channels and never miss an update, recipe or story.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 text-[.72rem] font-bold uppercase tracking-[.06em]">
          <a href={INSTAGRAM_URL} {...external} className={`inline-flex min-h-12 items-center gap-2 rounded-[14px_0_14px_0] px-5 transition hover:-translate-y-0.5 ${instagramBg}`}><InstagramIcon className="size-5" /> Instagram</a>
          <a href={YOUTUBE_URL} {...external} className={`inline-flex min-h-12 items-center gap-2 rounded-[14px_0_14px_0] px-5 transition hover:-translate-y-0.5 ${youtubeBg}`}><YouTubeIcon className="size-5" /> YouTube</a>
          {SPOTIFY_URL && <a href={SPOTIFY_URL} {...external} className={`inline-flex min-h-12 items-center gap-2 rounded-[14px_0_14px_0] px-5 transition hover:-translate-y-0.5 ${spotifyBg}`}><SpotifyIcon className="size-5" /> Spotify</a>}
          <a href={SUBSCRIBE_URL} {...external} className="inline-flex min-h-12 items-center gap-2 rounded-[14px_0_14px_0] border-2 border-white px-5 transition hover:-translate-y-0.5 hover:bg-white hover:text-[#04303a]">Subscribe now</a>
        </div>
      </section>
    </div>
  );
}

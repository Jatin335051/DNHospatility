"use client";

import MapEmbed from "../MapEmbed";
import { useState } from "react";
import { Pacifico } from "next/font/google";
import Squiggle from "../Squiggle";
import { YOUTUBE_URL, INSTAGRAM_URL, HANDLE, external, YouTubeIcon, InstagramIcon, youtubeBg, instagramBg } from "../socialLinks";

const script = Pacifico({ subsets: ["latin"], weight: "400" });

const EMAIL = "Dnhospitality.corp@gmail.com";
const PHONE = "761777 7774";
const ADDRESS = "Booth no 157, HUDA Market, Sector 4, Gurgaon, 122001";
const MAP_QUERY = encodeURIComponent(ADDRESS);

const topics = [
  { label: "Reservation", icon: "🍽️" },
  { label: "Private Event", icon: "🎉" },
  { label: "Feedback", icon: "⭐" },
  { label: "Catering", icon: "🍱" },
  { label: "Other", icon: "💬" },
];

// Each one is a tap target: call, write, or get directions.
const contacts = [
  { title: "Call us", text: PHONE, href: "tel:7617777774", action: "Call now", icon: "M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2Z" },
  { title: "Email us", text: EMAIL, href: `mailto:${EMAIL}`, action: "Write to us", icon: "M3 6h18v12H3V6Zm0 1 9 7 9-7" },
  { title: "Visit us", text: ADDRESS, href: `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`, action: "Get directions", external: true, icon: "M12 22s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12Zm0-9.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5Z" },
];

const shortcuts = [
  { title: "Explore the menu", text: "55 dishes across 6 kitchens", href: "/menu", icon: "M6 3v7a2 2 0 004 0V3M8 3v18M18 3c-2 1-3 4-3 8h3v10" },
  { title: "See our events", text: "Meetups, festivals and nights out", href: "/events", icon: "M7 2v4M17 2v4M3 9h18M5 4h14a2 2 0 012 2v13a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2Z" },
  { title: "Partner with us", text: "Open your own DN Snacks Xpress", href: "/partner", icon: "M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100-5.400-2.900-5.400 2.900 1-6.100L3.200 9.500l6.100-.9L12 3Z" },
];

const input =
  "min-h-[52px] w-full rounded-[12px_0_12px_0] border border-[#d6d1ca] bg-[#fbf6f0] px-4 text-base text-[#222] outline-none transition placeholder:text-[#9a9a9a] focus:border-[#04303a] focus:bg-white focus:ring-2 focus:ring-[#fbb800]";

const Icon = ({ d, className = "size-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

function Field({ label, optional, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-[.85rem] font-semibold text-[#04343f]">
        {label} {optional && <span className="font-normal text-[#777]">(optional)</span>}
      </span>
      {children}
    </label>
  );
}

export default function ContactView() {
  const [topic, setTopic] = useState("Reservation");
  const [sent, setSent] = useState(false);

  // There is no server behind this page, so the message is handed to the visitor's email app, ready to send.
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get("first")} ${f.get("last")}`.trim();
    const body = `${f.get("message")}\n\n${name}\nEmail: ${f.get("email")}${f.get("phone") ? `\nPhone: ${f.get("phone")}` : ""}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${topic} enquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="font-[family-name:var(--nf-poppins)]">
      {/* Banner */}
      <section className="relative isolate overflow-hidden bg-[#2a1d12] bg-[url('/partner-bg.webp')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,48,58,.96),rgba(4,48,58,.75)_55%,rgba(4,48,58,.45))]" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1300px] px-[6%] py-[clamp(48px,7vw,96px)] max-[600px]:px-5">
          <p className={`${script.className} text-[clamp(1.2rem,2vw,1.8rem)] text-[#fbb800]`}>We are always happy to talk</p>
          <h1 className="mt-1 max-w-[760px] text-[clamp(2rem,4.6vw,4rem)] font-semibold leading-[1.15] text-white">
            We&rsquo;d love to{" "}
            <span className="relative inline-block whitespace-nowrap text-[#fbb800]">
              hear from you
              <Squiggle color="#f93822" className="absolute inset-x-0 top-[96%] w-full" />
            </span>
          </h1>
          <div className="mt-9 flex flex-wrap gap-3 text-[.75rem] font-semibold uppercase tracking-[.06em]">
            <a href="tel:7617777774" className="inline-flex min-h-12 items-center gap-2 rounded-[14px_0_14px_0] bg-[#fbb800] px-7 text-[#04343f] transition hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(251,184,0,.45)]">
              <Icon d={contacts[0].icon} className="size-4" /> Call {PHONE}
            </a>
            <a href="#message" className="inline-flex min-h-12 items-center rounded-[14px_0_14px_0] border-2 border-white px-7 text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#04303a]">
              Send a message
            </a>
          </div>
        </div>
      </section>

      {/* Contact cards */}
      <section className="relative z-10 mx-auto -mt-10 grid w-[88%] max-[900px]:mt-6 max-w-[1150px] grid-cols-3 gap-5 max-[900px]:w-[calc(100%-32px)] max-[900px]:grid-cols-1 max-[900px]:gap-3">
        {contacts.map((c) => (
          <a
            key={c.title}
            href={c.href}
            {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex items-center gap-4 rounded-[8px_44px_8px_44px] border-t-4 border-[#fbb800] bg-white p-5 shadow-[0_14px_32px_rgba(4,52,63,.16)] transition duration-300 hover:-translate-y-1.5 hover:bg-[#04303a]"
          >
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#fbb800] text-[#04303a] transition duration-300 group-hover:-rotate-12">
              <Icon d={c.icon} />
            </span>
            <span className="min-w-0">
              <span className="block text-[.7rem] font-semibold uppercase tracking-[.14em] text-[#f93822] group-hover:text-[#fbb800]">{c.title}</span>
              <span className="mt-0.5 block break-words text-[.9rem] font-semibold leading-snug text-[#04343f] group-hover:text-white">{c.text}</span>
              <span className="mt-1 block text-[.75rem] font-semibold text-[#5d7b86] group-hover:text-white/80">{c.action} ⟶</span>
            </span>
          </a>
        ))}
      </section>

      {/* Form + map */}
      <section id="message" className="mx-auto mt-16 grid max-w-[1250px] scroll-mt-[calc(var(--nav-h)+16px)] grid-cols-[1.1fr_1fr] items-stretch gap-10 px-[5%] max-[900px]:grid-cols-1 max-[600px]:px-4">
        <div className="rounded-[8px_64px_8px_64px] bg-white p-[clamp(22px,4vw,44px)] shadow-[0_14px_36px_rgba(4,52,63,.1)] max-[600px]:rounded-[8px_40px_8px_40px]">
          <h2 className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-semibold text-[#04343f]">Send us a message</h2>
          <Squiggle className="w-36 text-[2.4rem]" />
          <p className="mt-3 text-[.9rem] text-[#5d7b86]">We&rsquo;ll reply within 2 hours during working hours.</p>

          <form onSubmit={submit} className="mt-7 space-y-5">
            <fieldset>
              <legend className="mb-3 text-[.85rem] font-semibold text-[#04343f]">What&rsquo;s this about?</legend>
              <div className="flex flex-wrap gap-2.5">
                {topics.map((t) => (
                  <label key={t.label} className="cursor-pointer">
                    <input type="radio" name="topic" value={t.label} checked={topic === t.label} onChange={() => setTopic(t.label)} className="peer sr-only" />
                    <span className="flex min-h-11 items-center gap-2 rounded-full border border-[#d6d1ca] bg-[#fbf6f0] px-4 text-[.8rem] font-semibold text-[#04343f] transition hover:border-[#fbb800] peer-checked:border-[#fbb800] peer-checked:bg-[#fbb800] peer-focus-visible:ring-2 peer-focus-visible:ring-[#04303a]">
                      <span aria-hidden="true">{t.icon}</span>
                      {t.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid grid-cols-2 gap-5 max-[600px]:grid-cols-1">
              <Field label="First name"><input required name="first" autoComplete="given-name" className={input} /></Field>
              <Field label="Last name"><input required name="last" autoComplete="family-name" className={input} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-5 max-[600px]:grid-cols-1">
              <Field label="Email address"><input required type="email" name="email" autoComplete="email" className={input} /></Field>
              <Field label="Phone number" optional><input type="tel" name="phone" autoComplete="tel" inputMode="tel" className={input} /></Field>
            </div>
            <Field label="Your message">
              <textarea required name="message" rows={5} placeholder="Tell us how we can help…" className={`${input} resize-y py-3`} />
            </Field>

            <button className="inline-flex min-h-[52px] items-center gap-3 rounded-[14px_0_14px_0] bg-[#fbb800] px-9 text-[.8rem] font-semibold uppercase tracking-[.06em] text-[#04343f] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(251,184,0,.45)]">
              Send message <span aria-hidden="true">⟶</span>
            </button>

            <div role="status" aria-live="polite">
              {sent && (
                <p className="rounded-[10px_0_10px_0] bg-[#4f9a1f]/10 p-4 text-[.85rem] leading-relaxed text-[#2f6b12]">
                  Your email app should now open with your message ready to send. If nothing opens, please email us directly at{" "}
                  <a href={`mailto:${EMAIL}`} className="font-semibold underline">{EMAIL}</a> or call{" "}
                  <a href="tel:7617777774" className="font-semibold underline">{PHONE}</a>.
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Map */}
        <div className="flex flex-col overflow-hidden rounded-[64px_8px_64px_8px] bg-[#04303a] text-white shadow-[0_14px_36px_rgba(4,52,63,.18)] max-[600px]:rounded-[40px_8px_40px_8px]">
          <div className="p-[clamp(22px,3vw,36px)] pb-4">
            <p className={`${script.className} text-xl text-[#fbb800]`}>Come say hello</p>
            <h2 className="mt-1 text-[1.4rem] font-semibold">Find us</h2>
            <p className="mt-2 text-[.85rem] leading-relaxed text-white/80">{ADDRESS}</p>
          </div>
          <MapEmbed
            title="Map showing our location in HUDA Market, Sector 4, Gurgaon"
            lat={28.47468}
            lng={77.01002}
            zoom={16}
            className="min-h-[320px] w-full flex-1"
          />
        </div>
      </section>

      {/* Social pages */}
      <section className="bg-[#04303a] px-5 py-12 text-center text-white">
        <p className={`${script.className} text-xl text-[#fbb800]`}>Follow along</p>
        <h2 className="mt-1 text-[clamp(1.3rem,2.2vw,1.9rem)] font-semibold">{HANDLE}</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-[.75rem] font-bold uppercase tracking-[.06em]">
          <a href={YOUTUBE_URL} {...external} className={`inline-flex min-h-12 items-center gap-3 rounded-[14px_0_14px_0] px-7 transition hover:-translate-y-0.5 ${youtubeBg}`}>
            <YouTubeIcon className="size-5" /> YouTube
          </a>
          <a href={INSTAGRAM_URL} {...external} className={`inline-flex min-h-12 items-center gap-3 rounded-[14px_0_14px_0] px-7 transition hover:-translate-y-0.5 ${instagramBg}`}>
            <InstagramIcon className="size-5" /> Instagram
          </a>
        </div>
      </section>

      {/* Other places to go */}
      <section className="mx-auto max-w-[1150px] px-[5%] pb-20 pt-16 max-[600px]:px-4">
        <h2 className="text-center text-[clamp(1.3rem,2.2vw,1.9rem)] font-semibold text-[#04343f]">Looking for something else?</h2>
        <Squiggle className="mx-auto w-40 text-[2.4rem]" />
        <ul className="mt-8 grid grid-cols-3 gap-5 max-[900px]:grid-cols-1 max-[900px]:gap-3">
          {shortcuts.map((s) => (
            <li key={s.title}>
              <a href={s.href} className="group flex h-full items-center gap-4 rounded-[6px_36px_6px_36px] bg-white p-5 shadow-[0_6px_20px_rgba(4,52,63,.09)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(4,52,63,.16)]">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#04303a] text-[#fbb800] transition duration-300 group-hover:-rotate-12 group-hover:bg-[#fbb800] group-hover:text-[#04303a]">
                  <Icon d={s.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-[#04343f]">{s.title}</span>
                  <span className="block text-[.8rem] text-[#5d7b86]">{s.text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

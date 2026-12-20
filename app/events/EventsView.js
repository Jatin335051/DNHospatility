"use client";

import { useEffect, useState } from "react";
import { Pacifico } from "next/font/google";
import Squiggle from "../Squiggle";

const script = Pacifico({ subsets: ["latin"], weight: "400" });

// baked: the photo file has badges drawn into it, so it is zoomed in to crop them out.
const events = [
  { img: "/events/dinner.png", title: "Friendship Dinner", cat: "Food", date: "2024-03-17", place: "Istanbul", by: "John Krebs", price: "$20", text: "The Friendship Dinner is a heartwarming event hosted by Eventchamp, designed to bring people together for an evening of food, fun, and laughter." },
  { img: "/events/cableway.png", title: "Table Mountain Cableway", cat: "Travel", date: "2024-04-14", place: "Cape Town", by: "John Krebs, Philip Young", price: "$30", text: "Experience breathtaking views and unforgettable moments at the Table Mountain Cableway. Join us at Eventchamp for a one-of-a-kind adventure above the clouds." },
  { img: "/events/party.png", baked: true, title: "CA After Party", cat: "Nightlife", date: "2026-02-14", place: "New York", by: "Cloud Inc., Gloria United", price: "$70", text: "Join us for the ultimate CA after party! Dance the night away with great music, drinks, and fun. Don't miss this unforgettable event. See you there!" },
];

const categories = ["All", ...new Set(events.map((e) => e.cat))];
const places = [...new Set(events.map((e) => e.place))];
const organizers = [...new Set(events.flatMap((e) => e.by.split(", ")))];
const none = { q: "", cat: "All", place: "", by: "", status: "", from: "" };

const month = (iso) => new Date(`${iso}T00:00`).toLocaleDateString("en-US", { month: "short" });
const longDate = (iso) => new Date(`${iso}T00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
const statusOf = (iso, today) => (!today ? "" : iso < today ? "Past" : iso === today ? "Ongoing" : "Upcoming");

const field =
  "h-12 w-full min-w-0 rounded-[12px_0_12px_0] border border-[#d6d1ca] bg-white px-3.5 text-[.8rem] text-[#04343f] outline-none transition focus:border-[#04303a] focus:ring-2 focus:ring-[#fbb800] max-[600px]:text-base";

const Icon = ({ d }) => (
  <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-[#f93822]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

function Photo({ event, className = "" }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={event.img}
        alt={event.title}
        className={`size-full object-cover transition duration-700 ${event.baked ? "scale-[1.4] group-hover:scale-[1.48]" : "group-hover:scale-110"}`}
      />
    </div>
  );
}

function Ticket({ event, flip, status }) {
  return (
    <article
      data-reveal
      className="group relative grid grid-cols-[1.05fr_1fr_190px] overflow-hidden rounded-[8px_64px_8px_64px] bg-white shadow-[0_10px_30px_rgba(4,52,63,.12)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_44px_rgba(4,52,63,.2)] max-[1000px]:grid-cols-1 max-[600px]:rounded-[8px_40px_8px_40px]"
    >
      <div className={`relative min-h-[270px] max-[1000px]:min-h-0 ${flip ? "min-[1001px]:order-2" : ""}`}>
        <Photo event={event} className="absolute inset-0 max-[1000px]:static max-[1000px]:aspect-[16/9]" />
        {/* Calendar leaf */}
        <time dateTime={event.date} className="absolute left-4 top-4 w-[68px] -rotate-6 overflow-hidden rounded-xl bg-white text-center shadow-lg transition duration-300 group-hover:rotate-0">
          <span className="block bg-[#f93822] py-1 text-[.65rem] font-semibold uppercase tracking-[.14em] text-white">{month(event.date)}</span>
          <span className="block text-[1.6rem] font-semibold leading-[1.2] text-[#04343f]">{Number(event.date.slice(8))}</span>
          <span className="block pb-1 text-[.6rem] text-[#777]">{event.date.slice(0, 4)}</span>
        </time>
      </div>

      <div className={`flex flex-col justify-center gap-3 p-8 max-[600px]:p-5 ${flip ? "min-[1001px]:order-1" : ""}`}>
        <span className="self-start rounded-[10px_0_10px_0] bg-[#04303a] px-3 py-1 text-[.65rem] font-semibold uppercase tracking-[.1em] text-white">{event.cat}</span>
        <h2 className="text-[clamp(1.3rem,2vw,1.8rem)] font-semibold leading-[1.2] text-[#04343f]">{event.title}</h2>
        <p className="text-[.84rem] leading-[1.7] text-[#555]">{event.text}</p>
        <ul className="grid gap-1.5 text-[.78rem] font-medium text-[#333]">
          <li className="flex items-center gap-2"><Icon d="M7 2v3M17 2v3M3 8h18M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />{longDate(event.date)}</li>
          <li className="flex items-center gap-2"><Icon d="M12 22s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12zM12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z" />{event.place}</li>
          <li className="flex items-center gap-2"><Icon d="M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.500 11a3.500 3.500 0 100-7 3.500 3.500 0 000 7zM21 20v-1a4 4 0 00-3-3.900M16 4.100a3.500 3.500 0 010 6.800" />{event.by}</li>
        </ul>
      </div>

      {/* Ticket stub */}
      <div className="relative order-3 flex flex-col items-center justify-center gap-2 border-l-2 border-dashed border-[#c9c2b8] bg-[#fbb800] p-5 text-center text-[#04303a] max-[1000px]:flex-row max-[1000px]:justify-between max-[1000px]:border-l-0 max-[1000px]:border-t-2 max-[1000px]:px-8 max-[600px]:px-5">
        <span className="absolute -left-3 -top-3 size-6 rounded-full bg-[#fbf6f0] max-[1000px]:-top-3" aria-hidden="true" />
        <span className="absolute -bottom-3 -left-3 size-6 rounded-full bg-[#fbf6f0] max-[1000px]:-right-3 max-[1000px]:-top-3 max-[1000px]:bottom-auto max-[1000px]:left-auto" aria-hidden="true" />
        <div>
          <span className="block text-[.65rem] font-semibold uppercase tracking-[.16em]">Entry</span>
          <span className="block text-[2.4rem] font-semibold leading-[1.1]">{event.price}</span>
        </div>
        <span className="min-h-6 rounded-full bg-white px-3 py-1 text-[.65rem] font-semibold uppercase tracking-[.1em]">{status || "Event"}</span>
      </div>
    </article>
  );
}

export default function EventsView() {
  const [filters, setFilters] = useState(none);
  const [today, setToday] = useState("");

  // Set after load: the page is built ahead of time, so "today" must come from the visitor's clock.
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA")), []);

  const set = (key) => (e) => setFilters((f) => ({ ...f, [key]: e.target.value }));
  const { q, cat, place, by, status, from } = filters;
  const needle = q.trim().toLowerCase();
  const shown = events.filter(
    (e) =>
      `${e.title} ${e.cat} ${e.place}`.toLowerCase().includes(needle) &&
      (cat === "All" || e.cat === cat) &&
      (!place || e.place === place) &&
      (!by || e.by.split(", ").includes(by)) &&
      (!status || statusOf(e.date, today) === status) &&
      (!from || e.date >= from)
  );
  const filtered = Object.keys(none).some((k) => filters[k] !== none[k]);

  const selects = [
    { key: "place", label: "Any location", options: places },
    { key: "by", label: "Any organizer", options: organizers },
    { key: "status", label: "Any status", options: ["Upcoming", "Ongoing", "Past"] },
  ];

  return (
    <div className="bg-[#fbf6f0] font-[family-name:var(--nf-poppins)]">
      <section className="relative isolate overflow-hidden bg-[#2a1d12] bg-[url('/partner-bg.webp')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,48,58,.96),rgba(4,48,58,.75)_55%,rgba(4,48,58,.45))]" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-[1300px] items-center justify-between gap-8 px-[6%] pb-28 pt-16 max-[600px]:px-5 max-[600px]:pb-20 max-[600px]:pt-10">
          <div>
            <p className={`${script.className} text-[clamp(1.2rem,2vw,1.8rem)] text-[#fbb800]`}>Eat, meet, celebrate</p>
            <h1 className="mt-1 inline-block text-[clamp(3rem,6.5vw,6rem)] font-semibold uppercase leading-[1.05] text-white">
              Events
              <Squiggle color="#f93822" className="w-full" />
            </h1>
            <p className="mt-4 max-w-[420px] text-[.9rem] leading-relaxed text-white/85">Find our meetups, food festivals and nights out.</p>
          </div>

          {/* Photo pile */}
          <div className="relative h-[290px] w-[500px] shrink-0 max-[1000px]:hidden" aria-hidden="true">
            {events.map((e, i) => (
              <figure
                key={e.title}
                className={`group absolute w-[230px] bg-white p-2.5 pb-3 shadow-[0_18px_36px_rgba(0,0,0,.45)] transition duration-300 hover:z-30 hover:rotate-0 hover:scale-110 ${
                  ["left-0 top-[34px] -rotate-[9deg]", "left-[132px] top-0 z-10 rotate-[3deg]", "right-0 top-[74px] z-20 rotate-[10deg]"][i]
                }`}
              >
                <Photo event={e} className="aspect-[4/3]" />
                <figcaption className={`${script.className} mt-2 truncate text-center text-[.8rem] text-[#04343f]`}>{e.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Filters, overlapping the header */}
      <div className="relative z-10 mx-auto -mt-14 w-[88%] max-w-[1150px] rounded-[8px_44px_8px_44px] border-t-4 border-[#fbb800] bg-white p-5 shadow-[0_18px_40px_rgba(4,52,63,.18)] max-[600px]:-mt-10 max-[600px]:w-[calc(100%-32px)] max-[600px]:p-4">
        <div className="grid grid-cols-5 gap-3 max-[900px]:grid-cols-2 max-[600px]:grid-cols-1">
          <input type="search" value={q} onChange={set("q")} placeholder="Search events" aria-label="Search events" className={field} />
          {selects.map((s) => (
            <select key={s.key} value={filters[s.key]} onChange={set(s.key)} aria-label={s.label} className={field}>
              <option value="">{s.label}</option>
              {s.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ))}
          <label className="flex items-center gap-2 text-[.72rem] font-semibold text-[#5d7b86]">
            From
            <input type="date" value={from} onChange={set("from")} className={field} />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilters((f) => ({ ...f, cat: c }))}
              aria-pressed={cat === c}
              className={`min-h-10 rounded-full px-5 text-[.74rem] font-semibold transition duration-200 ${cat === c ? "bg-[#fbb800] text-[#04343f]" : "bg-[#fbf6f0] text-[#04343f] hover:bg-[#fbb800]/30"}`}
            >
              {c}
            </button>
          ))}
          <p role="status" className="ml-auto text-[.74rem] text-[#5d7b86]">
            {shown.length} {shown.length === 1 ? "event" : "events"}
          </p>
          {filtered && (
            <button onClick={() => setFilters(none)} className="min-h-10 text-[.74rem] font-semibold text-[#f93822] underline">
              Clear filters
            </button>
          )}
        </div>
      </div>

      <section className="mx-auto grid w-[88%] max-w-[1150px] gap-10 pb-20 pt-14 max-[600px]:w-[calc(100%-32px)] max-[600px]:gap-7 max-[600px]:pt-9">
        {shown.length === 0 && (
          <div className="py-14 text-center">
            <p className={`${script.className} text-3xl text-[#1f3a4a]`}>No events found</p>
            <p className="mt-3 text-sm text-[#666]">Try a different search or clear the filters.</p>
          </div>
        )}
        {shown.map((e, i) => (
          <Ticket key={e.title} event={e} flip={i % 2 === 1} status={statusOf(e.date, today)} />
        ))}
      </section>

      {/* Contact strip */}
      <section className="bg-[#04303a] px-5 py-14 text-center text-white">
        <h2 data-reveal className="text-[clamp(1.4rem,2.6vw,2.3rem)] font-semibold">Planning something tasty?</h2>
        <Squiggle className="mx-auto mt-1 w-40 text-[2.4rem]" />
        <p className="mt-3 text-[.9rem] text-white/80">Talk to us about your event.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3 text-[.75rem] font-semibold uppercase tracking-[.06em]">
          <a href="tel:7617777774" className="inline-flex min-h-12 items-center rounded-[14px_0_14px_0] bg-[#fbb800] px-8 text-[#04343f] transition hover:-translate-y-0.5">
            Call 761777 7774
          </a>
          <a href="mailto:Dnhospitality.corp@gmail.com" className="inline-flex min-h-12 items-center rounded-[14px_0_14px_0] border-2 border-white px-8 transition hover:-translate-y-0.5 hover:bg-white hover:text-[#04303a]">
            Email us
          </a>
        </div>
      </section>
    </div>
  );
}

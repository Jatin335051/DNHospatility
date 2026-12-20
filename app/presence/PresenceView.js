"use client";

import Link from "next/link";
import MapEmbed from "../MapEmbed";

import { useEffect, useState } from "react";
import { Pacifico } from "next/font/google";
import Squiggle from "../Squiggle";
import Marquee from "../Marquee";
import { locations } from "../locations";

const script = Pacifico({ subsets: ["latin"], weight: "400" });

const PIN = "M12 22s7-6.500 7-12a7 7 0 10-14 0c0 5.500 7 12 7 12Zm0-9.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5Z";

const mapQuery = (l) => encodeURIComponent(l.address || l.name);

export default function PresenceView() {
  const [index, setIndex] = useState(0);
  const place = locations[index];

  // A link such as /presence#sohna opens with that outlet selected.
  useEffect(() => {
    const pick = () => {
      const i = locations.findIndex((l) => l.slug === window.location.hash.slice(1));
      if (i >= 0) setIndex(i);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  const select = (i) => {
    setIndex(i);
    history.replaceState(null, "", `#${locations[i].slug}`);
  };

  return (
    <div className="font-[family-name:var(--nf-poppins)]">
      {/* Header */}
      <section className="relative isolate overflow-hidden bg-[#2a1d12] bg-[url('/partner-bg.webp')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,48,58,.96),rgba(4,48,58,.75)_55%,rgba(4,48,58,.45))]" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-[1300px] items-center justify-between gap-8 px-[6%] py-[clamp(48px,7vw,96px)] max-[600px]:px-5">
          <div>
            <p className={`${script.className} text-[clamp(1.2rem,2vw,1.8rem)] text-[#fbb800]`}>Find a DN near you</p>
            <h1 className="mt-1 inline-block text-[clamp(2.4rem,5.5vw,5rem)] font-semibold uppercase leading-[1.1] text-white">
              Our Presence
              <Squiggle color="#f93822" className="w-full" />
            </h1>
            <p className="mt-4 max-w-[440px] text-[.95rem] leading-relaxed text-white/85">Taste &amp; Trust, served across Gurgaon.</p>
          </div>

          {/* Big number */}
          <div className="relative flex size-[220px] shrink-0 -rotate-6 flex-col items-center justify-center rounded-[8px_70px_8px_70px] bg-[#fbb800] text-[#04303a] shadow-[0_18px_36px_rgba(0,0,0,.4)] max-[800px]:hidden" aria-label={`${locations.length} locations`}>
            <span className="text-[6rem] font-semibold leading-none">{locations.length}</span>
            <span className="mt-1 text-[.85rem] font-semibold uppercase tracking-[.16em]">Locations</span>
            <span className={`${script.className} text-lg`}>in Gurgaon</span>
          </div>
        </div>
      </section>

      {/* Explorer */}
      <section className="mx-auto grid max-w-[1250px] grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] items-start gap-10 px-[5%] py-16 max-[900px]:grid-cols-1 max-[900px]:gap-6 max-[900px]:py-10 max-[600px]:px-4">
        <div>
          <h2 className="text-[clamp(1.4rem,2.4vw,2rem)] font-semibold text-[#04343f]">Pick a location</h2>
          <Squiggle className="w-36 text-[2.4rem]" />

          <ol className="relative mt-6 grid gap-3 max-[900px]:flex max-[900px]:gap-2 max-[900px]:overflow-x-auto max-[900px]:pb-2 max-[900px]:[scrollbar-width:none]">
            {/* dotted route linking the stops */}
            <span className="absolute bottom-6 left-[27px] top-6 border-l-2 border-dashed border-[#fbb800] max-[900px]:hidden" aria-hidden="true" />
            {locations.map((l, i) => {
              const on = i === index;
              return (
                <li key={l.slug} className="relative max-[900px]:shrink-0">
                  <button
                    onClick={() => select(i)}
                    aria-pressed={on}
                    className={`flex min-h-14 w-full items-center gap-4 rounded-[6px_30px_6px_30px] px-3 text-left text-[.95rem] font-semibold transition duration-200 max-[900px]:w-auto max-[900px]:whitespace-nowrap max-[900px]:pr-6 ${
                      on ? "bg-[#04303a] text-white shadow-[0_10px_22px_rgba(4,48,58,.3)]" : "bg-white text-[#04343f] shadow-[0_4px_14px_rgba(4,52,63,.08)] hover:-translate-y-0.5 hover:bg-[#fbb800]/20"
                    }`}
                  >
                    <span className={`flex size-9 shrink-0 items-center justify-center rounded-full text-[.8rem] transition duration-200 ${on ? "bg-[#fbb800] text-[#04303a]" : "bg-[#fbf6f0] text-[#04303a]"}`}>{i + 1}</span>
                    {l.name}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Selected outlet */}
        <div className="overflow-hidden rounded-[8px_64px_8px_64px] bg-white shadow-[0_18px_40px_rgba(4,52,63,.16)] max-[600px]:rounded-[8px_40px_8px_40px] min-[901px]:sticky min-[901px]:top-[calc(var(--nav-h)+24px)]">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-[#04303a] p-6 text-white">
            <div>
              <p className={`${script.className} text-lg text-[#fbb800]`}>Stop {index + 1} of {locations.length}</p>
              <h2 className="text-[1.5rem] font-semibold leading-tight">{place.name}</h2>
              {place.address && <p className="mt-1 text-[.8rem] text-white/80">{place.address}</p>}
            </div>
            <span className="flex size-12 items-center justify-center rounded-full bg-[#fbb800] text-[#04303a]">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PIN} /></svg>
            </span>
          </div>

          <MapEmbed
            title={`Map of ${place.name}`}
            lat={place.lat}
            lng={place.lng}
            zoom={place.address ? 16 : 14}
            className="h-[340px] w-full max-[600px]:h-[280px]"
          />

          <div className="flex flex-wrap gap-3 p-5 text-[.75rem] font-semibold uppercase tracking-[.06em]">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.address || `DN Snacks Xpress ${place.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-[14px_0_14px_0] bg-[#fbb800] px-6 text-[#04343f] transition hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(251,184,0,.45)]"
            >
              Get directions <span aria-hidden="true">⟶</span>
            </a>
            <a href="tel:7617777774" className="inline-flex min-h-12 items-center rounded-[14px_0_14px_0] border-2 border-[#04303a] px-6 text-[#04303a] transition hover:-translate-y-0.5 hover:bg-[#04303a] hover:text-white">
              Call 761777 7774
            </a>
          </div>
          <p className="px-5 pb-5 text-[.72rem] leading-relaxed text-[#777]">
            {place.address ? "Map shows our Sector 4 address." : "The map shows the area. Call us to confirm the exact spot before you visit."}
          </p>
        </div>
      </section>

      {/* Photos */}
      <section className="bg-[#fcf6f0] pb-12 pt-4">
        <h2 data-reveal className="text-center text-[clamp(1.3rem,2.2vw,1.9rem)] font-semibold text-[#04343f]">Life at DN</h2>
        <Squiggle className="mx-auto mb-7 w-32 text-[2.4rem]" />
        <Marquee
          prefix="presence"
          className="mx-auto w-[86.5%] [container-type:inline-size] max-[900px]:w-[calc(100%-32px)]"
          itemClass="mr-4 aspect-[252/183] w-[calc((100cqw-48px)/4)] rounded-[4px_28px_4px_28px] max-[900px]:mr-3 max-[900px]:w-[calc((100cqw-12px)/2)]"
        />
      </section>

      {/* Invitation */}
      <section className="bg-[#04303a] px-5 py-14 text-center text-white">
        <h2 data-reveal className="text-[clamp(1.4rem,2.6vw,2.3rem)] font-semibold">Want a DN in your neighbourhood?</h2>
        <Squiggle className="mx-auto mt-1 w-44 text-[2.4rem]" />
        <p className="mt-3 text-[.9rem] text-white/80">Open your own DN Snacks Xpress with 0% royalty.</p>
        <Link href="/partner" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-[14px_0_14px_0] bg-[#fbb800] px-8 text-[.75rem] font-semibold uppercase tracking-[.06em] text-[#04343f] transition hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(251,184,0,.45)]">
          Partner with us <span aria-hidden="true">⟶</span>
        </Link>
      </section>
    </div>
  );
}

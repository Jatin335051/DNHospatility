import Link from "next/link";
import Navbar from "./Navbar";
import Marquee from "./Marquee";
import Reveal from "./Reveal";
import Socials from "./Socials";
import Benefits from "./Benefits";
import Footer from "./Footer";
import { locations } from "./locations";
import CountUp from "./CountUp";
import Squiggle from "./Squiggle";
import Follow from "./Follow";

const stats = [
  { value: "8 Crores+", label: "Total Sales", icon: "M7 5h11M7 9h11M7 5h3a4 4 0 0 1 0 8H7l8 7" },
  { value: "2 Lakhs+", label: "Total Orders", icon: "M5 8h14l-1 12H6L5 8Zm4 2V7a3 3 0 0 1 6 0v3" },
  { value: "94,745", label: "Total Customers", icon: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Zm-6 9c0-3.5 2.700-6 6-6s6 2.500 6 6M16 4.500a3.500 3.500 0 0 1 0 6.500m2 3.500c2 .9 3 2.900 3 5.500" },
  { value: "59%", label: "Repeat Customers", icon: "M17 3l3 3-3 3M4 11v-1a4 4 0 0 1 4-4h12M7 21l-3-3 3-3m13-2v1a4 4 0 0 1-4 4H4" },
];

const cuisines = ["Momos", "Tandoor", "Chinese", "North Indian", "Continental", "Bakery", "Street Food"];

const bestSellers = [
  { name: "Street Food (Momo)", desc: "Beetroot water spinach okra water chestnut ricebean pea." },
  { name: "North Indian (Gravies)", desc: "Water spinach arugula pea tatsoi aubergine spring onion." },
  { name: "Bakery (Patties)", desc: "Dandelion zucchini burdock yarrow chickpea dandelion sorrel." },
];

const reviews = [
  { name: "Wade Warren", email: "nevaeh.simmons@example.com" },
  { name: "Wade Warren", email: "nevaeh.simmons@example.com" },
  { name: "Wade Warren", email: "nevaeh.simmons@example.com" },
  { name: "Wade Warren", email: "nevaeh.simmons@example.com" },
];

const sectionTitle = "text-center font-[family-name:var(--nf-lato)] font-bold text-[clamp(1.8rem,3.6vw,3.4rem)] text-[#04343f]";

export default function Home() {
  return (
    <>
      <Navbar />
      <Reveal />

      <main className="overflow-x-clip">
        {/* Hero */}
        <section className="relative flex min-h-[520px] flex-col justify-center bg-[#eef0f1] bg-cover bg-right bg-no-repeat min-[801px]:bg-[url('/hero-bg.webp')] max-[800px]:min-h-[clamp(520px,150vw,640px)] max-[800px]:justify-end max-[800px]:bg-[#04303a] max-[800px]:bg-[url('/hero-bg.webp')] max-[800px]:bg-[length:auto_72%] max-[800px]:bg-[position:right_top]">
          {/* Phones: a fade so the white text stays readable on the photo, and the rotating stamp */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,48,58,0)_0%,rgba(4,48,58,.08)_26%,rgba(4,48,58,.7)_50%,#04303a_69%)] min-[801px]:hidden" aria-hidden="true" />
          <div className="absolute right-4 top-[104px] z-10 size-[84px] rounded-full shadow-[0_10px_22px_rgba(0,0,0,.35)] min-[801px]:hidden" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="size-full animate-spin-slow">
              <circle cx="60" cy="60" r="58" fill="#f93822" />
              <path id="stamp-ring-small" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" fill="none" />
              <text fill="#fff" fontSize="12.5" fontWeight="700">
                <textPath href="#stamp-ring-small" textLength="266">TASTE &amp; TRUST • 25 YEARS •</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-[family-name:var(--nf-lato)] text-[1.3rem] text-[#fbb800]">DN</span>
          </div>
          <div className="relative w-full px-[70px] py-12 max-[1100px]:px-8 max-[800px]:px-5 max-[800px]:pb-9 max-[800px]:pt-32">
            <p className="mb-4 inline-flex items-center gap-2 rounded-[14px_0_14px_0] bg-[#04303a] px-4 py-2 font-[family-name:var(--nf-montserrat)] text-[.7rem] font-bold uppercase tracking-[.14em] text-white">
              <span className="text-[#fbb800]" aria-hidden="true">★</span> Serving since 2001
            </p>
            <h1 className="mb-7 font-[family-name:var(--nf-lato)] text-[clamp(30px,4.4vw,64px)] font-bold leading-[1.12] text-[#262626] max-[800px]:mb-6 max-[800px]:text-[clamp(36px,11vw,56px)] max-[800px]:text-white max-[800px]:[text-shadow:0_2px_14px_rgba(0,0,0,.45)]">
              Top 100{" "}
              <span className="relative inline-block whitespace-nowrap text-[#f93822] max-[800px]:text-[#fbb800]">
                Five-Ingredient
                <Squiggle className="absolute inset-x-0 top-[96%] w-full" />
              </span>
              <br />
              Dinners
            </h1>
            <div className="mb-9 flex flex-wrap items-center gap-3 font-[family-name:var(--nf-montserrat)] text-[.75rem] font-bold tracking-[.06em] max-[800px]:mb-0 max-[800px]:grid max-[800px]:grid-cols-2 max-[800px]:gap-2.5 max-[800px]:text-[.7rem]">
              <Link href="/menu" className="group inline-flex min-h-11 items-center justify-center gap-3 max-[800px]:min-h-[52px] max-[800px]:gap-2 max-[800px]:px-2 rounded-[14px_0_14px_0] bg-[#fbb800] max-[800px]:shadow-[0_8px_16px_rgba(251,184,0,.4)] px-7 text-[#04343f] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(251,184,0,.45)]">
                EXPLORE MENU <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">⟶</span>
              </Link>
              <Link href="/partner" className="inline-flex min-h-11 items-center justify-center rounded-[14px_0_14px_0] border-2 border-[#04303a] px-7 text-[#04303a] max-[800px]:min-h-[52px] max-[800px]:border-white max-[800px]:bg-black/20 max-[800px]:px-2 max-[800px]:text-white max-[800px]:backdrop-blur-[2px] transition duration-200 hover:-translate-y-0.5 hover:bg-[#04303a] hover:text-white">
                PARTNER WITH US
              </Link>
              {/* Rotating stamp */}
              <div className="relative ml-6 size-[104px] max-[1100px]:hidden" aria-hidden="true">
                <svg viewBox="0 0 120 120" className="size-full animate-spin-slow">
                  <circle cx="60" cy="60" r="58" fill="#f93822" />
                  <path id="stamp-ring" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0" fill="none" />
                  <text fill="#fff" fontSize="12.5" fontWeight="700">
                    <textPath href="#stamp-ring" textLength="266">TASTE &amp; TRUST • 25 YEARS •</textPath>
                  </text>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-[family-name:var(--nf-lato)] text-[1.6rem] text-[#fbb800]">DN</span>
              </div>
            </div>
            {/* Photos slide right-to-left inside their own box, so they never run over the food photo */}
            <Marquee
              prefix="hero"
              duration={30000}
              className="w-[56%] [container-type:inline-size] max-[1100px]:w-3/4 max-[800px]:hidden"
              itemClass="mr-4 aspect-[287/209] w-[calc((100cqw-48px)/4)] rounded-[4px_28px_4px_28px] max-[800px]:shadow-[0_6px_14px_rgba(4,48,58,.2)] max-[800px]:mr-3 max-[800px]:w-[calc((100cqw-12px)/2)]"
            />
          </div>
        </section>

        <div className="bg-[#fbf6f0] px-5 pb-9 pt-6 min-[801px]:hidden">
          <Marquee
            prefix="hero"
            duration={30000}
            className="w-full [container-type:inline-size]"
            itemClass="mr-3 aspect-[287/209] w-[calc((100cqw-12px)/2)] rounded-[4px_28px_4px_28px] shadow-[0_6px_14px_rgba(4,48,58,.2)]"
          />
        </div>

        {/* Cuisine ticker (decorative; the full list lives on the menu page) */}
        <div className="relative z-10 -my-3 -rotate-1 scale-x-[1.02] overflow-hidden bg-[#04303a] py-3.5 shadow-[0_8px_20px_rgba(4,48,58,.25)]" aria-hidden="true">
          <div className="flex w-max animate-ticker font-[family-name:var(--nf-poppins)] text-[.95rem] font-semibold uppercase tracking-[.12em] text-white max-[600px]:text-[.78rem]">
            {[0, 1, 2, 3].map((copy) =>
              cuisines.map((c) => (
                <span key={`${copy}-${c}`} className="flex items-center whitespace-nowrap">
                  <span className="px-7">{c}</span>
                  <span className="text-[#fbb800]">✦</span>
                </span>
              ))
            )}
          </div>
        </div>

        {/* Stats */}
        <section className="bg-white pb-14 pt-16 font-[family-name:var(--nf-open)] max-[600px]:pt-12">
          <div data-reveal className="grid grid-cols-4 gap-[3%] px-[4.8%] max-[900px]:grid-cols-2 max-[900px]:gap-4 max-[900px]:px-6 max-[600px]:gap-3 max-[600px]:px-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`group flex min-h-[138px] items-center gap-[4%] rounded-[12px_70px_6px_70px] bg-[#d6d1ca] pl-[7%] pr-[5%] shadow-[0_1px_3px_rgba(0,0,0,.12)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_24px_rgba(0,0,0,.15)] max-[700px]:min-h-24 max-[600px]:min-h-[104px] max-[600px]:flex-col max-[600px]:justify-center max-[600px]:gap-2 max-[600px]:rounded-[10px_36px_6px_36px] max-[600px]:px-3 max-[600px]:py-4 ${i === 0 || i === 3 ? "max-[600px]:bg-[#04303a]" : "max-[600px]:bg-[#fbb800]"}`}
              >
                <div className="flex aspect-square shrink-0 basis-[27%] items-center justify-center rounded-full border border-[#c9c2b8] bg-white text-[#04303a] transition duration-300 group-hover:-rotate-12 group-hover:bg-[#fbb800] max-[700px]:basis-[24%] max-[600px]:size-11 max-[600px]:basis-auto" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="w-1/2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={s.icon} /></svg>
                </div>
                <div className="flex flex-1 flex-col items-center text-center max-[600px]:flex-none">
                  <strong className={`text-[clamp(1.4rem,2.2vw,2.4rem)] max-[600px]:text-[1.35rem] font-semibold leading-[1.2] text-[#0e2a47] ${i === 0 || i === 3 ? "max-[600px]:text-white" : ""}`}><CountUp value={s.value} /></strong>
                  <span className={`mt-1.5 text-[clamp(.8rem,1vw,1rem)] max-[600px]:text-[.78rem] font-semibold text-[#111] ${i === 0 || i === 3 ? "max-[600px]:text-white/85" : ""}`}>{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Journey */}
        <section className="bg-[#d7d1c9] pt-[clamp(20px,3.5vw,48px)]">
          <h2 className="mx-4 text-center font-[family-name:var(--nf-poppins)] text-[clamp(1.25rem,3.1vw,3rem)] font-normal leading-[1.2] text-[#0d3342]">
            <span className="font-semibold text-[#f93822]">DN Snacks Xpress -</span> A Journey of Taste &amp; Trust
          </h2>
          <div data-reveal className="overflow-x-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/journey.webp"
              alt="DN Snacks Xpress journey timeline, from 2001 to 2026"
              className="mx-auto block h-auto w-full max-w-[1925px] max-[700px]:mx-0 max-[700px]:w-[920px] max-[700px]:max-w-none"
            />
          </div>
          <p className="hidden pb-4 pt-2 text-center text-[.8rem] text-[#0d3342] opacity-70 max-[700px]:block">Swipe to explore →</p>
        </section>

        {/* Best sellers */}
        <section className="bg-white pb-10 pt-6 font-[family-name:var(--nf-montserrat)]">
          <div className="grid grid-cols-[32fr_66fr] items-start pr-[2%] max-[900px]:grid-cols-1 max-[900px]:px-6">
            <div data-reveal className="pt-[52px] text-center max-[900px]:pb-7 max-[900px]:pt-4">
              <h2 className="text-[clamp(1.8rem,3.6vw,3.4rem)] font-bold leading-[1.1] text-[#04343f]">Best Sellers</h2>
              <Squiggle className="mx-auto w-40 text-[2.4rem]" />
              <p className="mb-3.5 mt-2 text-[clamp(.75rem,1.05vw,1rem)] font-semibold text-[#5d7b86]">Taste the Legacy, Trust the Legacy.</p>
              <Link
                href="/menu"
                className="inline-flex min-h-10 items-center rounded bg-[#fbb800] px-[30px] py-[3px] text-[.72rem] font-bold tracking-[.02em] text-[#04343f] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e5a800] hover:shadow-[0_8px_16px_rgba(251,184,0,.45)]"
              >
                SEE MORE
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-[2.4%] py-4 max-[600px]:-mx-6 max-[600px]:flex max-[600px]:snap-x max-[600px]:snap-mandatory max-[600px]:gap-4 max-[600px]:overflow-x-auto max-[600px]:px-6 max-[600px]:pb-3">
              {bestSellers.map((b, i) => (
                <article key={b.name} data-reveal className="group relative bg-white p-2.5 pb-5 text-center shadow-[0_6px_20px_rgba(4,52,63,.12)] transition duration-300 odd:rotate-[-1.5deg] even:rotate-[1.5deg] hover:z-10 hover:-translate-y-2 hover:rotate-0 hover:shadow-[0_18px_32px_rgba(4,52,63,.22)] rounded-[6px_40px_6px_40px] max-[600px]:w-[78%] max-[600px]:shrink-0 max-[600px]:snap-center">
                  <span className="absolute -left-2 -top-3 z-10 flex size-11 -rotate-12 items-center justify-center rounded-full bg-[#f93822] text-[.85rem] font-bold text-white shadow-md transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div className="overflow-hidden rounded-[4px_32px_4px_32px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/best-${i + 1}.png`}
                      alt={b.name}
                      className="block aspect-[240/165] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-5 text-[clamp(.85rem,1.1vw,1.05rem)] font-bold text-[#1a1a1a] max-[900px]:mt-4">{b.name}</h3>
                  <p className="mx-auto mt-1.5 max-w-[90%] text-[clamp(.6rem,.8vw,.72rem)] leading-[1.8] text-[#8a8a8a] max-[600px]:text-[.8rem]">{b.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Our presence */}
        <section className="bg-[#fcf6f0] pb-4 pt-7">
          <h2 className={sectionTitle}>Our Presence</h2>
          <Squiggle className="mx-auto mb-5 w-44 text-[2.4rem]" />
          <ul data-reveal className="mx-auto mb-3 flex max-w-[900px] flex-wrap justify-center gap-2.5 px-4 max-[600px]:grid max-[600px]:grid-cols-2 max-[600px]:gap-2 font-[family-name:var(--nf-montserrat)] text-[.75rem] font-semibold text-[#04343f]">
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={`/presence#${l.slug}`} className="flex min-h-11 items-center gap-1.5 rounded-[12px_0_12px_0] border border-[#d6d1ca] bg-white px-3.5 py-2 transition duration-200 hover:-translate-y-1 hover:border-[#04303a] hover:bg-[#04303a] hover:text-white">
                  <svg viewBox="0 0 24 24" className="size-3.5 fill-[#f93822]" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" /></svg>
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mb-7 text-center">
            <Link href="/presence" className="inline-flex min-h-11 items-center gap-2 text-[.75rem] font-bold uppercase tracking-[.06em] text-[#04343f] underline decoration-[#fbb800] decoration-2 underline-offset-4">
              See all locations on the map <span aria-hidden="true">⟶</span>
            </Link>
          </div>
          {/* Photos slide right-to-left inside the same box they occupied before */}
          <Marquee
            prefix="presence"
            className="mx-auto w-[86.5%] [container-type:inline-size] max-[900px]:w-[calc(100%-32px)]"
            itemClass="mr-4 aspect-[252/183] w-[calc((100cqw-48px)/4)] max-[900px]:mr-3 max-[900px]:w-[calc((100cqw-12px)/2)]"
          />
        </section>

        <Socials />

        {/* Happy customers */}
        <section className="bg-[#fbf6f0] pb-[70px] pt-7 font-[family-name:var(--nf-montserrat)]">
          <h2 className={sectionTitle}>Happy Customers</h2>
          <Squiggle className="mx-auto mb-3 w-52 text-[2.4rem]" />
          <p className="mx-4 mb-7 text-center text-[clamp(.7rem,.95vw,.85rem)] text-[#8a8a8a]">Inspired by recipes and creations of world’s best chefs</p>
          {/* Cards slide right-to-left inside the same box they occupied before */}
          <Marquee
            duration={36000}
            className="mx-auto -my-4 w-[89%] py-4 [container-type:inline-size] max-[900px]:w-[calc(100%-32px)]"
            itemClass="mr-4 w-[calc((100cqw-48px)/4)] max-[900px]:mr-3 max-[900px]:w-[calc((100cqw-12px)/2)]"
          >
            {reviews.map((r, i) => (
              <article
                key={i}
                className="group h-full rounded-[6px_48px_6px_48px] bg-white px-2 pb-6 pt-4 text-center transition duration-300 hover:-translate-y-2 hover:shadow-[0_16px_30px_rgba(0,0,0,.12)] sm:px-3 sm:pb-10 sm:pt-[22px]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/customer-${i + 1}.png`}
                  alt={r.name}
                  className="mx-auto mb-2 block size-[clamp(96px,10.1vw,124px)] rounded-full border-[6px] border-[#dcdcdc] bg-[#dcdcdc] object-cover transition-transform duration-300 group-hover:scale-105 max-[600px]:size-[80px] max-[600px]:border-4"
                />
                <div className="mb-4 text-[clamp(1.2rem,1.7vw,1.6rem)] leading-[1.2] tracking-[1px] text-[#fbb800]" aria-label="5 stars">★★★★★</div>
                <p className="break-words text-[clamp(.72rem,.95vw,.85rem)] leading-normal text-[#111] max-[600px]:text-[.68rem]">
                  {r.name}
                  <br />
                  {r.email}
                </p>
              </article>
            ))}
          </Marquee>
        </section>

        <Benefits playful />

        <Follow />
      </main>

      <Footer />
    </>
  );
}

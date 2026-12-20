import Navbar from "../Navbar";
import Reveal from "../Reveal";
import Benefits from "../Benefits";
import Footer from "../Footer";
import Follow from "../Follow";
import Squiggle from "../Squiggle";
import PartnerForm from "./PartnerForm";
import { FORM_URL } from "./formUrl";
import DocChecklist from "./DocChecklist";
import RoyaltyCalculator from "./RoyaltyCalculator";

export const metadata = {
  title: "Partner With Us – DN Snacks Xpress",
  description: "Get your restaurant delivery-ready in 24 hours with DN Snacks Xpress.",
};

const steps = [
  { n: 1, text: "Install the DN Snacks Xpress App", icon: "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm4 4v7m-3-3 3 3 3-3m-4 7h2" },
  { n: 2, text: "Login/Register using your phone number", icon: "M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 10c0-4 3-7 7-7 1.5 0 2.800.4 3.900 1.200M15 18l2 2 4-4" },
  { n: 3, text: "Enter restaurant details", icon: "M4 10v10h16V10M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0Zm7 10v-5h4v5" },
];

const highlights = ["0% Royalty", "Chef-less model", "25 Years of trust"];

const sectionTitle = "text-[clamp(1.5rem,2.8vw,2.5rem)] font-semibold leading-[1.2]";

export default function Partner() {
  return (
    <>
      <Navbar />
      <Reveal />

      <main className="overflow-x-clip font-[family-name:var(--nf-poppins)]">
        {/* Hero */}
        <section className="relative isolate bg-[#2a1d12] bg-[url('/partner-bg.webp')] bg-cover bg-center">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,48,58,.96),rgba(4,48,58,.78)_50%,rgba(4,48,58,.55))]" aria-hidden="true" />
          <div className="relative mx-auto grid min-h-[520px] max-w-[1400px] grid-cols-[1.25fr_auto_1fr] items-center gap-10 px-[6%] py-16 max-[1000px]:grid-cols-1 max-[1000px]:justify-items-center max-[1000px]:px-5 max-[1000px]:py-10">
            <div className="max-[1000px]:w-full">
              <p className="inline-block rounded-[14px_0_14px_0] bg-white px-4 py-2 text-[.68rem] font-semibold uppercase tracking-[.16em] text-[#04303a]">
                Partner with DN Snacks Xpress
              </p>
              <h1 className="mt-5 text-[clamp(2.2rem,4.4vw,4rem)] font-semibold leading-[1.15] text-white">
                Increase your{" "}
                <span className="relative inline-block whitespace-nowrap text-[#fbb800]">
                  online orders
                  <Squiggle color="#f93822" className="absolute inset-x-0 top-[96%] w-full" />
                </span>
              </h1>
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[.76rem] font-medium text-white">
                    <span className="text-[#fbb800]" aria-hidden="true">✦</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* QR card: scans to the partner form; the card is also a link for visitors on a computer */}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex -rotate-3 flex-col items-center rounded-[8px_36px_8px_36px] bg-[#fbb800] p-4 text-center shadow-[0_18px_36px_rgba(0,0,0,.35)] transition duration-300 hover:rotate-0 hover:scale-105"
            >
              <div className="relative size-[170px] overflow-hidden rounded-xl bg-white p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/partner-qr.svg" alt="QR code for the DN Snacks Xpress partner form" className="block size-full" />
                <span className="absolute inset-x-1 h-1 animate-scan rounded bg-[#f93822] shadow-[0_0_12px_3px_rgba(249,56,34,.7)]" aria-hidden="true" />
              </div>
              <p className="mt-3 max-w-[170px] text-[.7rem] font-semibold leading-[1.5] text-[#04303a]">
                Become a DN Snacks Xpress Partner By Scanning the QR
              </p>
            </a>

            <div id="get-started" className="flex w-full scroll-mt-[calc(var(--nav-h)+16px)] justify-end max-[1000px]:justify-center">
              <PartnerForm />
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="bg-[#fbf6f0] px-[6%] py-16 max-[900px]:px-5 max-[900px]:py-12">
          <div className="mx-auto max-w-[1200px]">
            <div className="grid grid-cols-[1.3fr_1fr] items-center gap-8 max-[900px]:grid-cols-1">
              <div data-reveal>
                <p className="text-[.9rem] text-[#5d7b86]">In just 3 easy steps</p>
                <h2 className={`${sectionTitle} mt-1 text-[#04343f]`}>
                  Get your restaurant delivery-ready in <span className="text-[#f93822]">24hrs!</span>
                </h2>
                <Squiggle className="mt-1 w-40 text-[2.4rem]" />
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/partner-steps.png" alt="Two partners shaking hands" className="block h-auto w-full max-w-[340px] justify-self-center mix-blend-multiply" />
            </div>

            {/* Delivery road */}
            <div className="relative mt-8 h-14 max-[800px]:hidden" aria-hidden="true">
              <div className="absolute inset-x-0 bottom-0 h-3 rounded-full bg-[#04303a]" />
              <div className="absolute inset-x-3 bottom-[5px] border-t-2 border-dashed border-[#fbb800]" />
              <svg viewBox="0 0 64 44" className="absolute bottom-2.5 w-16 animate-ride">
                <rect x="2" y="6" width="20" height="18" rx="3" fill="#f93822" />
                <path d="M8 25h26l8-16h8M42 9l8 22M22 31h16" fill="none" stroke="#04303a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M10 31c0-8 16-8 20 0" fill="#fbb800" />
                <circle cx="14" cy="35" r="7" fill="#04303a" />
                <circle cx="50" cy="35" r="7" fill="#04303a" />
                <circle cx="14" cy="35" r="2.5" fill="#fff" />
                <circle cx="50" cy="35" r="2.5" fill="#fff" />
              </svg>
            </div>

            <ol className="mt-8 grid grid-cols-3 gap-6 max-[800px]:grid-cols-1">
              {steps.map((s) => (
                <li
                  key={s.n}
                  data-reveal
                  className="group relative overflow-hidden rounded-[8px_52px_8px_52px] bg-white p-6 shadow-[0_6px_20px_rgba(4,52,63,.09)] transition duration-300 hover:-translate-y-2 hover:bg-[#04303a] hover:shadow-[0_18px_32px_rgba(4,48,58,.28)]"
                >
                  <span className="pointer-events-none absolute -bottom-6 right-3 text-[7rem] font-semibold leading-none text-[#04303a]/[.07] group-hover:text-white/10" aria-hidden="true">{s.n}</span>
                  <span className="flex size-14 items-center justify-center rounded-full bg-[#fbb800] text-[#04303a] transition duration-300 group-hover:-rotate-12">
                    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={s.icon} /></svg>
                  </span>
                  <span className="mt-4 block text-[.68rem] font-semibold uppercase tracking-[.14em] text-[#f93822] group-hover:text-[#fbb800]">Step {s.n}</span>
                  <span className="relative mt-1 block text-[1rem] font-semibold leading-snug text-[#222] group-hover:text-white">{s.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Documents */}
        <section className="bg-white px-[6%] py-16 max-[900px]:px-5 max-[900px]:py-12">
          <div className="mx-auto grid max-w-[1100px] grid-cols-2 items-center gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-6">
            <div data-reveal className="text-center">
              <h2 className={`${sectionTitle} text-[#04343f]`}>Keep these documents handy</h2>
              <Squiggle className="mx-auto mt-1 w-40 text-[2.4rem]" />
              <p className="mt-3 text-[.9rem] text-[#5d7b86]">For an easy form filling process.</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/partner-docs.png" alt="Two partners shaking hands over puzzle pieces" className="mx-auto mt-4 block h-auto w-full max-w-[380px]" />
            </div>
            <div data-reveal>
              <DocChecklist />
            </div>
          </div>
        </section>

        {/* Royalty calculator */}
        <section className="bg-[#04303a] px-[6%] py-16 max-[900px]:px-5 max-[900px]:py-12">
          <h2 data-reveal className={`${sectionTitle} text-center text-white`}>What does 0% royalty mean for you?</h2>
          <Squiggle className="mx-auto mb-10 mt-1 w-48 text-[2.4rem]" />
          <RoyaltyCalculator />
        </section>

        <Benefits playful />
        <Follow />
      </main>

      <Footer />
    </>
  );
}

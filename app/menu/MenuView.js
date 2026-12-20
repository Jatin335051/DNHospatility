"use client";

import { useEffect, useRef, useState } from "react";
import { Pacifico } from "next/font/google";
import Squiggle from "../Squiggle";

const script = Pacifico({ subsets: ["latin"], weight: "400" });

const PIZZA = "PIZZA (PAN/THIN CRUST)";
const categories = [
  {
    name: "Tandoor",
    items: ["Aloo Paratha", "Aloo Pyaaz Paratha", "Paneer Paratha", "Mix Veg Paratha", "Tandoori Chaap", "Malai Chaap", "DN Special Chaap", "Lahori Chaap", "Veg Seekh Kebab", "Veg Shammi Kebab"],
  },
  {
    name: "Continental",
    items: ["Poha", "French Fries", "Peri Peri French Fries", "Paneer Shawarma", `Margherita ${PIZZA}`, `Cheese and Corn ${PIZZA}`, `Veg Farmer ${PIZZA}`, `Tandoori Paneer ${PIZZA}`, `Veggie Overload ${PIZZA}`, `Paneer Makhani ${PIZZA}`],
  },
  {
    name: "Indian Gravies",
    items: ["Mix Vegetable", "Bhaji", "Kadhai Paneer", "Kadhai Soya Chaap", "Shahi Paneer", "Butter Soya Chaap", "Dal Makhani", "Idli Sambhar", "Chole"],
  },
  {
    name: "Rice and Biryani",
    items: ["Veg Biryani", "Hyderabadi Paneer Tikka Biryani", "Hyderabadi Soya Chaap Biryani", "Steamed Rice", "Jeera Rice", "Nawabi Rice"],
  },
  {
    name: "Momos",
    items: ["Veg Steamed Momos", "Paneer Steamed Momos", "Veg Tandoori Momos", "Paneer Tandoori Momos", "Veg Kurkure Momos", "Paneer Kurkure Momos", "Veg Korean Momos", "Paneer Korean Momos", "Veg Jhol Momos", "Paneer Jhol Momos"],
  },
  {
    name: "Chinese",
    items: ["Spring Roll", "Veg Manchurian Dry", "Veg Manchurian Gravy", "Chilli Paneer Gravy", "Veg Fried Rice", "Paneer Fried Rice", "Garlic Schezwan Rice", "Veg Noodles", "Chilli Garlic Noodles", "Hakka Noodles"],
  },
];

// Dish photos available so far (others show an empty circle).
const photos = {
  "Aloo Paratha": "/menu/tandoor-1.png",
  "Aloo Pyaaz Paratha": "/menu/tandoor-2.png",
  "Paneer Paratha": "/menu/tandoor-3.png",
  "Mix Veg Paratha": "/menu/tandoor-4.png",
  "Tandoori Chaap": "/menu/tandoor-5.png",
  "Malai Chaap": "/menu/tandoor-6.png",
  "DN Special Chaap": "/menu/tandoor-7.png",
  "Lahori Chaap": "/menu/tandoor-8.png",
  "Veg Seekh Kebab": "/menu/tandoor-9.png",
  "Veg Shammi Kebab": "/menu/tandoor-10.png",
  ["Poha"]: "/menu/continental-1.png",
  ["French Fries"]: "/menu/continental-2.png",
  ["Paneer Shawarma"]: "/menu/continental-3.png",
  [`Margherita ${PIZZA}`]: "/menu/continental-4.png",
  [`Cheese and Corn ${PIZZA}`]: "/menu/continental-5.png",
  [`Veg Farmer ${PIZZA}`]: "/menu/continental-6.png",
  [`Tandoori Paneer ${PIZZA}`]: "/menu/continental-7.png",
  [`Veggie Overload ${PIZZA}`]: "/menu/continental-8.png",
  [`Paneer Makhani ${PIZZA}`]: "/menu/continental-9.png",
  "Mix Vegetable": "/menu/more-1.png",
  "Bhaji": "/menu/more-2.png",
  "Kadhai Paneer": "/menu/more-3.png",
  "Kadhai Soya Chaap": "/menu/more-4.png",
  "Shahi Paneer": "/menu/more-5.png",
  "Butter Soya Chaap": "/menu/more-6.png",
  "Dal Makhani": "/menu/more-7.png",
  "Idli Sambhar": "/menu/more-8.png",
  "Chole": "/menu/more-9.png",
  "Veg Biryani": "/menu/more-10.png",
  "Hyderabadi Paneer Tikka Biryani": "/menu/more-11.png",
  "Hyderabadi Soya Chaap Biryani": "/menu/more-12.png",
  "Steamed Rice": "/menu/more-13.png",
  "Jeera Rice": "/menu/more-14.png",
  "Nawabi Rice": "/menu/more-15.png",
  "Veg Steamed Momos": "/menu/momos-1.png",
  "Paneer Steamed Momos": "/menu/momos-2.png",
  "Veg Tandoori Momos": "/menu/momos-3.png",
  "Paneer Tandoori Momos": "/menu/momos-4.png",
  "Veg Kurkure Momos": "/menu/momos-5.png",
  "Paneer Kurkure Momos": "/menu/momos-6.png",
  "Veg Korean Momos": "/menu/momos-7.png",
  "Paneer Korean Momos": "/menu/momos-8.png",
  "Veg Jhol Momos": "/menu/momos-9.png",
  "Paneer Jhol Momos": "/menu/momos-10.png",
  "Spring Roll": "/menu/chinese-1.png",
  "Veg Manchurian Dry": "/menu/chinese-2.png",
  "Veg Manchurian Gravy": "/menu/chinese-3.png",
  "Chilli Paneer Gravy": "/menu/chinese-4.png",
  "Veg Fried Rice": "/menu/chinese-5.png",
  "Paneer Fried Rice": "/menu/chinese-6.png",
  "Garlic Schezwan Rice": "/menu/chinese-7.png",
  "Veg Noodles": "/menu/chinese-8.png",
  "Chilli Garlic Noodles": "/menu/chinese-9.png",
  "Hakka Noodles": "/menu/chinese-10.png",
};

// Every dish on the current menu is vegetarian.
const isVeg = () => true;

const allDishes = categories.flatMap((c) => c.items);
const slug = (name) => name.toLowerCase().replace(/\s+/g, "-");
// Dishes shown on the round plates in the header.
const plates = ["DN Special Chaap", `Veg Farmer ${PIZZA}`, "Veg Steamed Momos"];

function VegMark() {
  return (
    <span className="flex size-4 items-center justify-center border-2 border-[#4f9a1f] bg-white" title="Vegetarian">
      <span className="size-1.5 rounded-full bg-[#4f9a1f]" />
    </span>
  );
}

function DishCard({ name }) {
  const pizza = name.endsWith(PIZZA);
  const title = pizza ? `${name.slice(0, -PIZZA.length).trim()} Pizza` : name;

  return (
    <li
      data-reveal
      className="group relative flex flex-col items-center rounded-[6px_44px_6px_44px] bg-white px-3 pb-5 pt-5 text-center shadow-[0_4px_14px_rgba(4,52,63,.08)] transition duration-300 hover:-translate-y-2 hover:bg-[#04303a] hover:shadow-[0_18px_32px_rgba(4,48,58,.28)] max-[600px]:rounded-[6px_32px_6px_32px] max-[600px]:px-2"
    >
      <span className="absolute left-3 top-3">
        <VegMark />
      </span>
      {name.startsWith("DN Special") && (
        <span className="absolute -right-1.5 -top-2.5 z-10 rotate-6 rounded-[8px_0_8px_0] bg-[#f93822] px-2.5 py-1 text-[.6rem] font-semibold uppercase tracking-[.08em] text-white shadow-md">
          House special
        </span>
      )}
      <div className="rounded-full border-2 border-dashed border-[#fbb800] p-1.5 transition duration-500 group-hover:rotate-45">
        <div className="size-[124px] overflow-hidden rounded-full bg-[#d6d1ca] transition duration-500 group-hover:-rotate-45 max-[600px]:size-[100px]">
          {photos[name] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photos[name]} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.18]" />
          ) : (
            <span className={`${script.className} flex size-full items-center justify-center text-2xl text-[#04303a]`} aria-hidden="true">DN</span>
          )}
        </div>
      </div>
      <h3 className="mt-3.5 text-[.82rem] font-semibold leading-[1.35] text-[#1f3a4a] transition-colors group-hover:text-white max-[600px]:text-[.74rem]">{title}</h3>
      {pizza && (
        <p className="mt-2 rounded-full bg-[#fbb800]/25 px-2.5 py-0.5 text-[.62rem] font-semibold text-[#04343f] transition-colors group-hover:bg-[#fbb800]">
          Pan / Thin crust
        </p>
      )}
    </li>
  );
}

export default function MenuView() {
  const [mode, setMode] = useState("veg");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(categories[0].name);
  const chips = useRef(null);
  const results = useRef(null);

  const needle = query.trim().toLowerCase();
  const shown = categories
    .map((c) => ({
      ...c,
      items: c.items.filter((n) => (mode === "veg" ? isVeg(n) : !isVeg(n)) && n.toLowerCase().includes(needle)),
    }))
    .filter((c) => c.items.length > 0);

  // Highlight the category currently being read.
  useEffect(() => {
    const onScroll = () => {
      let current = categories[0].name;
      for (const c of categories) {
        const el = document.getElementById(slug(c.name));
        if (el && el.getBoundingClientRect().top <= 200) current = c.name;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the highlighted chip visible when the chip row scrolls sideways (phones).
  useEffect(() => {
    const row = chips.current;
    const chip = row?.querySelector('[aria-current="true"]');
    if (!chip) return;
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const search = (value) => {
    setQuery(value);
    // If the reader is far down the list, bring the first match into view.
    if (results.current.getBoundingClientRect().top < 0) results.current.scrollIntoView();
  };

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#2a1d12] bg-[url('/partner-bg.webp')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,48,58,.95),rgba(4,48,58,.7)_55%,rgba(4,48,58,.35))]" aria-hidden="true" />
        <div className="relative flex items-center justify-between gap-8 px-[7%] py-[clamp(36px,5vw,72px)] font-[family-name:var(--nf-poppins)] max-[600px]:px-5">
          <div>
            <p className={`${script.className} text-[clamp(1.1rem,1.8vw,1.6rem)] text-[#fbb800]`}>Freshly made, full of flavour</p>
            <h1 className="mt-1 inline-block text-[clamp(2.4rem,5vw,4.6rem)] font-semibold uppercase leading-[1.1] text-white">
              Our Menu
              <Squiggle className="w-full" />
            </h1>
            <p className="mt-4 text-[.85rem] text-white/85">
              {allDishes.length} vegetarian dishes across {categories.length} kitchens
            </p>
            <div className="mt-5 inline-flex gap-1.5 rounded-[18px_0_18px_0] bg-white p-1.5">
              {[
                { id: "veg", label: "Veg", color: "bg-[#4f9a1f]" },
                { id: "nonveg", label: "Non-veg", color: "bg-[#d90000]" },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  aria-pressed={mode === m.id}
                  className={`min-h-10 rounded-[14px_0_14px_0] px-6 text-[.7rem] font-semibold uppercase tracking-[.06em] transition duration-200 ${
                    mode === m.id ? `${m.color} text-white` : "text-[#04343f] hover:bg-[#04343f]/10"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Overlapping dish plates */}
          <div className="relative h-[270px] w-[430px] shrink-0 max-[1000px]:hidden" aria-hidden="true">
            {plates.map((n, i) => (
              <div
                key={n}
                className={`absolute rounded-full border-2 border-dashed border-[#fbb800] p-2 ${
                  ["left-0 top-[62px] size-[170px]", "left-[132px] top-0 z-10 size-[210px]", "right-0 top-[118px] z-20 size-[150px]"][i]
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photos[n]} alt="" className="size-full animate-spin-slow rounded-full object-cover shadow-[0_14px_30px_rgba(0,0,0,.45)]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category bar: stays under the navbar */}
      <nav aria-label="Menu categories" className="sticky top-[var(--nav-h)] z-10 border-b border-[#e4ddd3] bg-white/95 font-[family-name:var(--nf-poppins)] shadow-[0_6px_16px_rgba(4,52,63,.08)] backdrop-blur">
        <div className="flex items-center gap-4 px-[4%] py-2.5 max-[900px]:flex-col max-[900px]:items-stretch max-[900px]:gap-2 max-[600px]:px-4">
          <ul ref={chips} className="relative flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none]">
            {categories.map((c) => {
              const empty = !shown.some((s) => s.name === c.name);
              const current = !empty && active === c.name;
              return (
                <li key={c.name} className="shrink-0">
                  <a
                    href={`#${slug(c.name)}`}
                    aria-current={current}
                    aria-disabled={empty}
                    className={`flex min-h-11 items-center gap-2 rounded-full py-1 pl-1 pr-4 text-[.74rem] font-semibold transition duration-200 ${
                      current ? "bg-[#fbb800] text-[#04343f]" : "bg-[#fbf6f0] text-[#04343f] hover:bg-[#fbb800]/30"
                    } ${empty ? "pointer-events-none opacity-35" : ""}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photos[c.items[0]]} alt="" className="size-9 rounded-full object-cover" />
                    {c.name}
                  </a>
                </li>
              );
            })}
          </ul>
          <input
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
            placeholder="Search a dish…"
            aria-label="Search a dish"
            className="min-h-11 w-[240px] rounded-[14px_0_14px_0] border border-[#d6d1ca] bg-white px-4 text-[.8rem] text-[#04343f] outline-none focus:border-[#04303a] focus:ring-2 focus:ring-[#fbb800] max-[900px]:w-full max-[600px]:text-base"
          />
        </div>
      </nav>

      <div ref={results} className="min-h-[60vh] scroll-mt-[calc(var(--nav-h)+130px)] bg-[#fbf6f0] font-[family-name:var(--nf-poppins)]">
        <p className="sr-only" role="status">{shown.reduce((sum, c) => sum + c.items.length, 0)} dishes shown</p>
        {shown.length === 0 && (
          <div className="px-4 py-20 text-center">
            <p className={`${script.className} text-3xl text-[#1f3a4a]`}>{mode === "veg" ? "No dish found" : "Coming soon"}</p>
            <p className="mt-3 text-sm text-[#666]">
              {mode === "veg" ? `Nothing matches “${query.trim()}”.` : "Our non-veg dishes are not on the menu yet."}
            </p>
            <button
              onClick={() => { setMode("veg"); setQuery(""); }}
              className="mt-6 min-h-11 rounded-[14px_0_14px_0] bg-[#fbb800] px-7 text-[.75rem] font-semibold uppercase tracking-[.06em] text-[#04343f] transition hover:-translate-y-0.5"
            >
              See all veg dishes
            </button>
          </div>
        )}
        {shown.map((c) => (
          <section
            key={c.name}
            id={slug(c.name)}
            className="scroll-mt-[calc(var(--nav-h)+65px)] px-[4%] pb-14 pt-10 even:bg-[#ece6de] max-[900px]:scroll-mt-[calc(var(--nav-h)+110px)] max-[600px]:px-4"
          >
            <div className="mb-9 flex items-end gap-4">
              <h2 className={`${script.className} text-[clamp(1.7rem,2.8vw,2.6rem)] text-[#1f3a4a]`}>
                {c.name}
                <Squiggle color="#4f9a1f" className="w-full" />
              </h2>
              <span className="mb-2 rounded-[10px_0_10px_0] bg-[#04303a] px-3 py-1 text-[.65rem] font-semibold uppercase tracking-[.08em] text-white">
                {c.items.length} {c.items.length === 1 ? "dish" : "dishes"}
              </span>
            </div>
            <ul className="grid grid-cols-5 gap-x-[2.4%] gap-y-7 max-[1100px]:grid-cols-4 max-[900px]:grid-cols-3 max-[600px]:grid-cols-2 max-[600px]:gap-x-3 max-[600px]:gap-y-4">
              {c.items.map((n) => (
                <DishCard key={n} name={n} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

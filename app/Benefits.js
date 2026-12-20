import Link from "next/link";
const benefits = [
  { big: "0%", title: "Unconditional 0% Royalty", text: "Retain 100% of your earnings with our unconditional 0% royalty model and low aggregator commissions, ensuring every sale contributes directly to your bottom line." },
  { icon: "/benefit-chef.png", title: "Operational Simplicity (Chef-less Model)", text: "Eliminate the complexity of high-skill hiring with our chef-less model, designed for consistency and ease of management without the need for specialized culinary staff." },
  { big: "25 Years", title: "25 Years of Trusted Excellence", text: "Partner with a brand built on 25 years of legacy, offering a proven foundation of expertise and stability in the hospitality industry." },
  { icon: "/benefit-hand.png", title: "Total Ownership (FOFO Model)", text: "Experience 100% autonomy through our Franchise Owned, Franchise Operated (FOFO) model, giving you full control over your business operations and local success." },
  { icon: "/benefit-chart.png", title: "Strategic Mass-Premium Growth", text: "Drive high returns with low capex through a mass-premium pricing strategy and a diverse menu spanning more than 7 global cuisines." },
];

// playful: show each benefit as a leaf-shaped card (home page).
export default function Benefits({ playful = false }) {
  return (
        <section className="bg-[#d9d1ca] pb-11 pt-14">
          <h2 className="mx-4 mb-14 text-center max-[600px]:mb-8 font-[family-name:var(--nf-merri)] text-[clamp(1.3rem,2.1vw,2.2rem)] font-bold text-[#04343f]">
            Benefits of Partnering with DN Hospitality
          </h2>
          <div className={`mx-auto grid w-[87%] grid-cols-5 items-start gap-x-[1.6%] max-[900px]:grid-cols-2 max-[900px]:gap-x-6 max-[900px]:gap-y-8 max-[600px]:grid-cols-1 max-[600px]:gap-y-6 ${
            playful ? "max-[600px]:flex max-[600px]:w-full max-[600px]:snap-x max-[600px]:snap-mandatory max-[600px]:items-stretch max-[600px]:gap-4 max-[600px]:overflow-x-auto max-[600px]:px-5 max-[600px]:pb-4 max-[600px]:[scrollbar-width:none]" : "max-[600px]:w-[calc(100%-40px)]"
          }`}>
            {benefits.map((b) => (
              <div
                key={b.title}
                data-reveal
                className={`group transition duration-300 hover:-translate-y-[5px] ${
                  playful
                    ? "self-stretch rounded-[6px_44px_6px_44px] max-[600px]:w-[82%] max-[600px]:shrink-0 max-[600px]:snap-center border-t-4 border-[#fbb800] bg-[#fbf6f0] px-4 pb-6 pt-3 hover:border-[#f93822] hover:bg-white hover:shadow-[0_16px_30px_rgba(4,52,63,.16)]"
                    : ""
                }`}
              >
                <div className={`flex h-[76px] items-center max-[600px]:mb-1 max-[600px]:h-12 max-[600px]:pl-0 ${playful ? "" : "pl-[26px]"}`}>
                  {b.big ? (
                    <span className="font-[family-name:var(--nf-montserrat)] text-[clamp(1.8rem,2.6vw,2.6rem)] font-semibold leading-none text-[#04343f]">{b.big}</span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={b.icon}
                      alt=""
                      className="block h-auto w-[clamp(48px,3.4vw,64px)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-[1.12]"
                    />
                  )}
                </div>
                <h3 className="mb-4 border-b border-[#6f7f86] pb-1.5 font-[family-name:var(--nf-lato)] text-[clamp(.78rem,.85vw,.9rem)] font-bold tracking-[.02em] text-[#04343f]">{b.title}</h3>
                <p className="font-[family-name:var(--nf-merri)] text-[clamp(.78rem,.85vw,.88rem)] font-light leading-[1.55] text-[#55595c]">{b.text}</p>
              </div>
            ))}
          </div>
          {playful && <p className="hidden pt-1 text-center text-[.8rem] text-[#04343f] opacity-70 max-[600px]:block">Swipe to see more →</p>}
          <div data-reveal className="text-center">
            <Link
              href="/about"
              className="mt-10 inline-flex min-h-10 items-center gap-3 rounded-[14px_0_14px_0] bg-[#fbb800] px-[30px] py-3.5 font-[family-name:var(--nf-montserrat)] text-[.72rem] font-bold tracking-[.06em] text-[#04343f] transition duration-200 hover:-translate-y-0.5 hover:bg-[#e5a800] hover:shadow-[0_8px_16px_rgba(251,184,0,.45)]"
            >
              MORE ABOUT US <span aria-hidden="true">⟶</span>
            </Link>
          </div>
        </section>

  );
}

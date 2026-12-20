import { YOUTUBE_URL, INSTAGRAM_URL, HANDLE, external, YouTubeIcon, InstagramIcon, youtubeBg, instagramBg } from "./socialLinks";

export default function Follow() {
  return (
        <section className="bg-[#fbf6f0] px-4 pb-8 pt-5 text-center font-[family-name:var(--nf-merri)]">
          <h2 className="text-[clamp(1.4rem,2.2vw,1.8rem)] font-bold text-[#04343f]">
            <a href={INSTAGRAM_URL} {...external} className="hover:underline">{HANDLE}</a>
          </h2>
          <p className="mx-auto mt-2 max-w-[420px] text-[.62rem] italic leading-[1.5] text-[#2b2b2b] min-[500px]:text-[.65rem]">
            And stay updated on the latest launches, the newest cafes and everything else we’re up to. Tag us and we might feature you on our page!
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <a href={YOUTUBE_URL} {...external} aria-label="DN Hospitality on YouTube (opens in a new tab)" className={`flex size-11 items-center justify-center rounded-full ${youtubeBg} shadow-[0_6px_14px_rgba(196,0,11,.3)] transition duration-200 hover:-translate-y-0.5 hover:scale-110`}>
              <YouTubeIcon className="size-6" />
            </a>
            <a href={INSTAGRAM_URL} {...external} aria-label="DN Hospitality on Instagram (opens in a new tab)" className={`flex size-11 items-center justify-center rounded-full ${instagramBg} shadow-[0_6px_14px_rgba(163,57,200,.3)] transition duration-200 hover:-translate-y-0.5 hover:scale-110`}>
              <InstagramIcon className="size-6" />
            </a>
          </div>
        </section>
  );
}

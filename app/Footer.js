import Link from "next/link";
import { locations } from "./locations";
import { YOUTUBE_URL, INSTAGRAM_URL, external } from "./socialLinks";

export 
function FooterCol({ title, children, wide = false }) {
  return (
    <div data-reveal className={`pt-[58px] max-[900px]:pt-0 ${wide ? "max-[600px]:col-span-2" : ""}`}>
      <h4 className="mb-3 text-[12.5px] font-bold tracking-[.06em] text-white">{title}</h4>
      <ul className="text-[12.5px] leading-[19.5px] tracking-[.05em]">{children}</ul>
    </div>
  );
}

export default function Footer() {
  return (
      <footer className="bg-[#293d4c] pb-[90px] pt-[38px] font-[family-name:var(--nf-roboto)] text-[#f1f4f6] max-[900px]:py-10 max-[600px]:py-8">
        <div className="grid grid-cols-[735fr_192fr_199fr_254fr_540fr] items-start max-[900px]:grid-cols-2 max-[900px]:gap-6 max-[900px]:px-6">
          <div data-reveal className="pl-[12.2vw] max-[900px]:col-span-full max-[900px]:flex max-[900px]:justify-center max-[900px]:p-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-footer.png" alt="DN Hospitality" className="block h-auto w-[min(194px,10.1vw)] max-[900px]:w-[150px] max-[600px]:w-[130px]" />
          </div>

          <FooterCol title="COMPANY">
            {["Partner with us", "FAQs", "Privacy Policy"].map((l) => (
              <li key={l}><a href={l === "Partner with us" ? "/partner" : "#"} className="hover:underline">{l}</a></li>
            ))}
          </FooterCol>

          <FooterCol title="Our Presence">
            {locations.map((l) => <li key={l.slug}><Link href={`/presence#${l.slug}`} className="hover:underline">{l.name}</Link></li>)}
          </FooterCol>

          <FooterCol title="Socials" wide>
            <li>Youtube: <a href={YOUTUBE_URL} {...external} className="hover:underline">@dnhospitalityindia</a></li>
            <li>Insta: <a href={INSTAGRAM_URL} {...external} className="hover:underline">@dnhospitalityindia</a></li>
            <li>Insta: @dnhospitalitcrew</li>
          </FooterCol>

          <FooterCol title="CONTACT" wide>
            <li>Contact:</li>
            <li>Booth no 157, HUDA Market, Sector 4, Gurgaon, 122001</li>
            <li className="mt-[22px]">761777 7774</li>
            <li>
              <a href="mailto:Dnhospitality.corp@gmail.com" className="break-all underline">Dnhospitality.corp@gmail.com</a>
            </li>
          </FooterCol>
        </div>
      </footer>
  );
}

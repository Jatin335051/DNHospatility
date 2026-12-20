import Navbar from "../Navbar";
import Reveal from "../Reveal";
import Footer from "../Footer";
import SocialHub from "./SocialHub";

export const metadata = {
  title: "Our Brands – DN Hospitality",
  description: "Watch the latest reels, videos, podcasts and brand stories from DN Hospitality.",
};

export default function BrandsPage() {
  return (
    <>
      <Navbar />
      <Reveal />
      <main className="flow-root overflow-x-clip bg-[#fbf6f0]">
        <SocialHub />
      </main>
      <Footer />
    </>
  );
}

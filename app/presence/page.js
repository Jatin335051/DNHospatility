import Navbar from "../Navbar";
import Reveal from "../Reveal";
import Footer from "../Footer";
import Follow from "../Follow";
import PresenceView from "./PresenceView";

export const metadata = {
  title: "Our Presence – DN Hospitality",
  description: "Find a DN Snacks Xpress outlet near you across Gurgaon.",
};

export default function PresencePage() {
  return (
    <>
      <Navbar />
      <Reveal />
      <main className="overflow-x-clip bg-[#fbf6f0]">
        <PresenceView />
        <Follow />
      </main>
      <Footer />
    </>
  );
}

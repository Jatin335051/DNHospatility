import Navbar from "../Navbar";
import Reveal from "../Reveal";
import Footer from "../Footer";
import ContactView from "./ContactView";

export const metadata = {
  title: "About Us – DN Hospitality",
  description: "Get in touch with DN Hospitality for reservations, events, feedback or just a hello.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <Reveal />
      <main className="overflow-x-clip bg-[#fbf6f0]">
        <ContactView />
      </main>
      <Footer />
    </>
  );
}

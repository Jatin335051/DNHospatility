import Navbar from "../Navbar";
import Reveal from "../Reveal";
import Footer from "../Footer";
import Benefits from "../Benefits";
import Follow from "../Follow";
import EventsView from "./EventsView";

export const metadata = {
  title: "Events – DN Hospitality",
  description: "Find DN Hospitality events, meetups and food festivals.",
};

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <Reveal />
      <main>
        <EventsView />
        <Benefits playful />
        <Follow />
      </main>
      <Footer />
    </>
  );
}

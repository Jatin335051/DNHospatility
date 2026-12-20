import Navbar from "../Navbar";
import Reveal from "../Reveal";
import Footer from "../Footer";
import MenuView from "./MenuView";

export const metadata = {
  title: "Menu – DN Snacks Xpress",
  description: "Explore the DN Snacks Xpress menu: Tandoor, Continental and more.",
};

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <Reveal />
      <main>
        <MenuView />
      </main>
      <Footer />
    </>
  );
}

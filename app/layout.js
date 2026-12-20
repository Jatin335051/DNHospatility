import { Lato, Roboto, Open_Sans, Poppins, Montserrat, Merriweather } from "next/font/google";
import "./globals.css";

const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--nf-lato" });
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--nf-roboto" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "600"], variable: "--nf-open" });
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "600"], variable: "--nf-poppins" });
const montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--nf-montserrat" });
const merriweather = Merriweather({ subsets: ["latin"], weight: ["300", "400", "700"], style: ["normal", "italic"], variable: "--nf-merri" });

export const metadata = {
  title: "DN Snacks Xpress – A Journey of Taste & Trust",
  description: "DN Snacks Xpress – quality snacks, delivered with trust.",
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#04303a" };

const fontVars = [lato, roboto, openSans, poppins, montserrat, merriweather].map((f) => f.variable).join(" ");

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fontVars} scroll-smooth [-webkit-text-size-adjust:100%]`}>
      <body className={[
          "overflow-x-hidden bg-[#f6efe3] font-sans leading-normal text-[#2b2b2b]",
          // global focus ring + pointer cursor on buttons
          "[&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-[3px] [&_a:focus-visible]:outline-[#fbb800]",
          "[&_button]:cursor-pointer [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-[3px] [&_button:focus-visible]:outline-[#fbb800]",
          // respect "reduce motion" system setting
          "motion-reduce:[&_*]:!transition-none motion-reduce:[&_*]:!animate-none",
        ].join(" ")}>{children}</body>
    </html>
  );
}

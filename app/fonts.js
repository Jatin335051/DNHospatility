// Fonts are self-hosted (files in ./fonts) so builds never depend on Google Fonts being reachable.
// next/font/local needs literal values, so everything is written out in full.
import localFont from "next/font/local";

export const lato = localFont({
  src: [
    { path: "./fonts/lato-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--nf-lato",
  display: "swap",
});

export const roboto = localFont({
  src: [
    { path: "./fonts/roboto-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/roboto-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/roboto-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--nf-roboto",
  display: "swap",
});

export const openSans = localFont({
  src: [
    { path: "./fonts/open-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/open-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--nf-open",
  display: "swap",
});

export const poppins = localFont({
  src: [
    { path: "./fonts/poppins-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--nf-poppins",
  display: "swap",
});

export const montserrat = localFont({
  src: [
    { path: "./fonts/montserrat-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/montserrat-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/montserrat-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/montserrat-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--nf-montserrat",
  display: "swap",
});

export const merriweather = localFont({
  src: [
    { path: "./fonts/merriweather-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/merriweather-latin-300-italic.woff2", weight: "300", style: "italic" },
    { path: "./fonts/merriweather-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/merriweather-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/merriweather-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/merriweather-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--nf-merri",
  display: "swap",
});

export const pacifico = localFont({
  src: [
    { path: "./fonts/pacifico-latin-400-normal.woff2", weight: "400", style: "normal" },
  ],
  display: "swap",
});


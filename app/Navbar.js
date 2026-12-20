"use client";

import Link from "next/link";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { YOUTUBE_URL, INSTAGRAM_URL, external, YouTubeIcon, InstagramIcon, youtubeBg, instagramBg } from "./socialLinks";

const left = [
  { label: "Home", href: "/" },
  { label: "Our Brands", href: "/brands" },
  { label: "Menu", href: "/menu" },
  { label: "Our Presence", href: "/presence" },
  { label: "Events", href: "/events" },
];

// The page you are on stays gold with its underline showing.
const linkCls = (current) =>
  "relative block py-2 transition-colors hover:text-[#f2b01e] " +
  "after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:rounded-full after:bg-[#f2b01e] " +
  "after:transition-transform hover:after:scale-x-100 " +
  (current ? "text-[#f2b01e] after:scale-x-100" : "after:scale-x-0");

const listCls = "flex items-center gap-9 text-[.86rem] font-semibold uppercase tracking-[.1em] max-[1000px]:hidden";

// Phone and tablet menu
const mobileLinks = [
  { label: "Home", href: "/", icon: "M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" },
  { label: "Our Brands", href: "/brands", icon: "M3 12V4a1 1 0 011-1h8l9 9-9 9-9-9Zm5-4h.01" },
  { label: "Menu", href: "/menu", icon: "M6 3v7a2 2 0 004 0V3M8 3v18M18 3c-2 1-3 4-3 8h3v10" },
  { label: "Our Presence", href: "/presence", icon: "M12 22s7-6.5 7-12a7 7 0 10-14 0c0 5.5 7 12 7 12Zm0-9.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5Z" },
  { label: "Events", href: "/events", icon: "M7 2v4M17 2v4M3 9h18M5 4h14a2 2 0 012 2v13a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2Z" },
  { label: "Stories", href: "#", icon: "M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4V4Zm16 0h-6a2 2 0 00-2 2v14a2 2 0 012-2h6V4Z" },
  { label: "About Us", href: "/about", icon: "M12 22a10 10 0 100-20 10 10 0 000 20Zm0-11v6m0-10h.01" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);
  const pathname = usePathname();

  // While the menu is open: stop the page scrolling behind it, close on Escape or on a wide screen.
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1001px)");
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onWide = () => desktop.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onWide);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 border-b-[3px] border-[#fbb800] bg-[linear-gradient(180deg,#06404f,#04303a)] text-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_8px_22px_rgba(0,0,0,.3)]" : ""
      }`}
    >
      <div className="grid h-[var(--nav-h)] grid-cols-[1fr_auto_1fr] grid-rows-[var(--nav-h)] items-center px-[3vw] max-[1000px]:flex max-[1000px]:justify-between max-[1000px]:px-4">
        <ul className={listCls}>
          {left.map((l) => (
            <li key={l.label}>
              <Link href={l.href} className={linkCls(l.href === pathname)} aria-current={l.href === pathname ? "page" : undefined} onClick={close}>{l.label}</Link>
            </li>
          ))}
        </ul>

        <Link
          href="/"
          className={`group relative z-10 order-0 flex items-center justify-center self-start rounded-b-[26px] border-b-4 border-[#fbb800] bg-[#04303a] px-6 transition-all duration-300 max-[1000px]:rounded-b-[20px] max-[1000px]:px-4 ${
            scrolled
              ? "h-[var(--nav-h)]"
              : "h-[calc(var(--nav-h)+32px)] shadow-[0_12px_22px_rgba(0,0,0,.3)] max-[1000px]:h-[calc(var(--nav-h)+20px)]"
          }`}
          aria-label="DN Hospitality home"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="DN Hospitality"
            className={`block w-auto transition-all duration-300 group-hover:scale-105 ${
              scrolled ? "h-[56px] max-[1000px]:h-[46px]" : "h-[84px] max-[1000px]:h-[66px]"
            }`}
          />
        </Link>

        <ul className={`${listCls} justify-end`}>
          <li><a href="#" className={linkCls(false)} onClick={close}>Stories</a></li>
          <li>
            <Link
              href="/partner"
              onClick={close}
              aria-current={pathname === "/partner" ? "page" : undefined}
              className={`inline-flex min-h-11 items-center rounded-[14px_0_14px_0] px-6 shadow-[0_6px_16px_rgba(255,90,95,.35)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#fbb800] hover:text-[#04303a] hover:shadow-[0_8px_18px_rgba(251,184,0,.4)] ${
                pathname === "/partner" ? "bg-[#fbb800] text-[#04303a]" : "bg-[#ff5a5f]"
              }`}
            >
              Partner With Us
            </Link>
          </li>
          <li><Link href="/about" className={linkCls(pathname === "/about")} aria-current={pathname === "/about" ? "page" : undefined} onClick={close}>About Us</Link></li>
        </ul>

        <button
          className="order-1 hidden size-12 flex-col justify-center gap-[5px] rounded-[12px_0_12px_0] bg-white/10 px-2.5 max-[1000px]:flex"
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`block h-0.5 rounded bg-white transition duration-200 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-0.5 rounded bg-white transition duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 rounded bg-white transition duration-200 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Phone and tablet menu */}
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`absolute inset-x-0 top-full hidden h-[calc(100dvh-100%)] flex-col overflow-y-auto overscroll-contain bg-[#04303a] bg-[radial-gradient(circle_at_100%_0%,rgba(251,184,0,.2),transparent_45%),radial-gradient(circle_at_0%_100%,rgba(249,56,34,.22),transparent_45%)] px-5 pb-6 pt-10 transition-all duration-300 max-[1000px]:flex ${
          open ? "visible opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <ul className="mx-auto grid w-full max-w-[520px] gap-2">
          {mobileLinks.map((l, i) => {
            const current = l.href === pathname;
            return (
              <li
                key={l.label}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                className={`transition duration-300 ${open ? "translate-x-0 opacity-100" : "-translate-x-6 opacity-0"}`}
              >
                <Link
                  href={l.href}
                  onClick={close}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-[54px] items-center gap-3.5 rounded-[6px_28px_6px_28px] px-3 text-[.85rem] font-semibold uppercase tracking-[.08em] transition-colors ${
                    current ? "bg-[#fbb800] text-[#04303a]" : "bg-white/[.07] text-white active:bg-white/20"
                  }`}
                >
                  <span className={`flex size-9 shrink-0 items-center justify-center rounded-full ${current ? "bg-[#04303a] text-[#fbb800]" : "bg-white/10 text-[#fbb800]"}`}>
                    <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={l.icon} /></svg>
                  </span>
                  <span className="flex-1">{l.label}</span>
                  <span className="pr-2 opacity-60" aria-hidden="true">⟶</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div
          style={{ transitionDelay: open ? "420ms" : "0ms" }}
          className={`mx-auto mt-5 w-full max-w-[520px] transition duration-300 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
        >
          <Link
            href="/partner"
            onClick={close}
            className="flex min-h-14 items-center justify-center gap-3 rounded-[18px_0_18px_0] bg-[#ff5a5f] text-[.85rem] font-bold uppercase tracking-[.08em] text-white shadow-[0_10px_24px_rgba(255,90,95,.4)]"
          >
            Partner With Us <span aria-hidden="true">⟶</span>
          </Link>
          <p className="mt-4 text-center text-[.75rem] text-white/70">
            <a href="tel:7617777774" className="inline-block py-2 font-semibold text-[#fbb800]">Call 761777 7774</a>
            <span className="px-2" aria-hidden="true">•</span>
            Taste &amp; Trust since 2001
          </p>
          <div className="mt-2 flex justify-center gap-3">
            <a href={YOUTUBE_URL} {...external} aria-label="DN Hospitality on YouTube (opens in a new tab)" className={`flex size-11 items-center justify-center rounded-full ${youtubeBg}`}>
              <YouTubeIcon className="size-6" />
            </a>
            <a href={INSTAGRAM_URL} {...external} aria-label="DN Hospitality on Instagram (opens in a new tab)" className={`flex size-11 items-center justify-center rounded-full ${instagramBg}`}>
              <InstagramIcon className="size-6" />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

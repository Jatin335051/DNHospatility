"use client";

import { useState } from "react";
import { FORM_URL } from "./formUrl";

export default function PartnerForm() {
  const [value, setValue] = useState("");
  const ready = value.trim().length >= 5;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!ready) return;
        // Opens the partner form in a new tab; if the browser blocks the new tab, open it here instead.
        const tab = window.open(FORM_URL, "_blank");
        if (tab) tab.opener = null;
        else window.location.href = FORM_URL;
      }}
      className="w-full max-w-[360px] rounded-[8px_44px_8px_44px] border-t-4 border-[#fbb800] bg-white p-6 text-[#222] shadow-[0_18px_40px_rgba(0,0,0,.35)] max-[800px]:max-w-full"
    >
      <h2 className="text-[1.3rem] font-semibold text-[#111]">Get Started</h2>
      <p className="mt-1.5 text-[.76rem] leading-[1.5] text-[#777]">Enter a mobile number or restaurant ID to continue</p>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Restaurant ID / Mobile number"
        aria-label="Restaurant ID or mobile number"
        className="mt-4 h-12 w-full rounded-[12px_0_12px_0] border border-[#ddd] px-3.5 text-[.85rem] max-[600px]:text-base outline-none placeholder:text-[#aaa] focus:border-[#fbb800]"
      />
      <button
        disabled={!ready}
        className="mt-3 h-12 w-full rounded-[14px_0_14px_0] bg-[#ddd] text-[.8rem] font-bold uppercase tracking-[.06em] text-[#fff] transition enabled:bg-[#fbb800] enabled:text-[#04343f] enabled:hover:bg-[#e5a800] disabled:cursor-not-allowed"
      >
        Continue
      </button>
      <p className="mt-3 text-[.68rem] leading-[1.6] text-[#777]">
        By logging in, I agree to DN Snacks Xpress <a href="#" className="font-semibold text-[#111] underline">terms &amp; conditions</a>
      </p>
    </form>
  );
}

"use client";

import { useState } from "react";

const docs = [
  { t: "FSSAI License copy", link: "Apply Here", href: "https://foscos.fssai.gov.in/" },
  { t: "Your Restaurant menu" },
  { t: "Bank details" },
  { t: "GSTIN", link: "Apply Here", href: "https://www.gst.gov.in/" },
  { t: "PAN card copy" },
];

// Visitors tick off what they already have; nothing is saved or sent.
export default function DocChecklist() {
  const [have, setHave] = useState([]);
  const toggle = (t) => setHave((h) => (h.includes(t) ? h.filter((x) => x !== t) : [...h, t]));
  const done = have.length === docs.length;

  return (
    <div className="rounded-[8px_56px_8px_56px] bg-white p-7 shadow-[0_14px_36px_rgba(4,52,63,.12)] max-[600px]:rounded-[8px_36px_8px_36px] max-[600px]:p-5">
      <div className="flex items-center gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-full" style={{ background: `conic-gradient(#4f9a1f ${(have.length / docs.length) * 360}deg, #e7e1d8 0)` }} aria-hidden="true">
          <span className="flex size-12 items-center justify-center rounded-full bg-white text-[.8rem] font-semibold text-[#04343f]">{have.length}/{docs.length}</span>
        </div>
        <p role="status" className="text-[.95rem] font-semibold text-[#04343f]">
          {done ? "All set! You are ready to register." : `Tick what you already have: ${have.length} of ${docs.length} ready`}
        </p>
      </div>

      <ul className="mt-5 grid gap-2.5">
        {docs.map((d) => {
          const checked = have.includes(d.t);
          return (
            <li key={d.t} className={`flex items-center gap-3 rounded-[14px_0_14px_0] border px-4 transition duration-200 ${checked ? "border-[#4f9a1f] bg-[#4f9a1f]/10" : "border-[#e7e1d8] hover:border-[#fbb800]"}`}>
              <label className="flex min-h-12 flex-1 cursor-pointer items-center gap-3 text-[.85rem] font-medium text-[#222]">
                <input type="checkbox" checked={checked} onChange={() => toggle(d.t)} className="size-5 shrink-0 accent-[#4f9a1f]" />
                <span className={checked ? "line-through opacity-60" : ""}>{d.t}</span>
              </label>
              {d.link && !checked && (
                <a href={d.href} target="_blank" rel="noopener noreferrer" className="shrink-0 text-[.75rem] font-semibold text-[#b27f00] underline">{d.link}<span className="sr-only"> for {d.t} (opens in a new tab)</span></a>
              )}
            </li>
          );
        })}
      </ul>

      <a
        href="#get-started"
        className={`mt-5 flex min-h-12 items-center justify-center gap-3 rounded-[14px_0_14px_0] text-[.75rem] font-semibold uppercase tracking-[.06em] transition duration-200 hover:-translate-y-0.5 ${done ? "bg-[#fbb800] text-[#04343f] shadow-[0_8px_16px_rgba(251,184,0,.45)]" : "bg-[#04303a] text-white"}`}
      >
        Get started <span aria-hidden="true">⟶</span>
      </a>
    </div>
  );
}

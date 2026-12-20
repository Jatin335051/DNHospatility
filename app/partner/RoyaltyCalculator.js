"use client";

import { useState } from "react";

const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

function Slider({ label, value, shown, onChange, ...range }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3 text-[.85rem] font-medium text-white/85">
        {label}
        <strong className="text-[1.35rem] font-semibold text-[#fbb800]">{shown}</strong>
      </span>
      <input type="range" value={value} onChange={(e) => onChange(Number(e.target.value))} aria-valuetext={shown} className="mt-2 h-8 w-full cursor-pointer accent-[#fbb800]" {...range} />
    </label>
  );
}

// Plain arithmetic on the visitor's own numbers: sales × royalty rate. Not an earnings promise.
export default function RoyaltyCalculator() {
  const [sales, setSales] = useState(300000);
  const [rate, setRate] = useState(6);
  const monthly = (sales * rate) / 100;

  return (
    <div className="mx-auto grid max-w-[1100px] grid-cols-[1.1fr_1fr] items-center gap-12 max-[900px]:grid-cols-1 max-[900px]:gap-8">
      <div className="grid gap-7">
        <Slider label="Your monthly sales" value={sales} shown={rupees(sales)} onChange={setSales} min={50000} max={2000000} step={10000} />
        <Slider label="Royalty another franchise might charge" value={rate} shown={`${rate}%`} onChange={setRate} min={1} max={15} step={1} />
      </div>

      <div className="rounded-[8px_70px_8px_70px] bg-[#fbf6f0] p-8 text-center text-[#04343f] shadow-[0_20px_44px_rgba(0,0,0,.35)] max-[600px]:rounded-[8px_44px_8px_44px] max-[600px]:p-6">
        <p className="text-[.8rem] font-semibold uppercase tracking-[.12em]">With 0% royalty you keep</p>
        <p className="mt-2 text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-none text-[#f93822]">{rupees(monthly * 12)}</p>
        <p className="mt-2 text-[.9rem] font-semibold">more every year</p>
        <p className="mt-4 border-t border-dashed border-[#c9c2b8] pt-4 text-[.8rem]">That is {rupees(monthly)} every month.</p>
        <p className="mt-2 text-[.68rem] leading-relaxed text-[#5d6b72]">
          Illustration only, based on the figures you choose. It does not include aggregator commissions, taxes or running costs.
        </p>
      </div>
    </div>
  );
}

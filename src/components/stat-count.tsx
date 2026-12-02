"use client";
import CountUp from "react-countup";

// "500+", "2.000", "1.7", "12 +", "98%". Dot/comma + exactly 3 digits = thousands separator, otherwise decimal.
const RE = /^(\D*?)(\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d+)?)(\D*)$/;

export function parseStat(value: string | number) {
  const m = String(value).trim().match(RE);
  if (!m) return null;
  const [, prefix, num, suffix] = m;
  const thousands = /^\d{1,3}(?:[.,]\d{3})+$/.test(num);
  const mark = num.match(/[.,]/)?.[0];
  return {
    prefix,
    suffix,
    end: Number(thousands ? num.replace(/[.,]/g, "") : num.replace(",", ".")),
    decimals: thousands || !mark ? 0 : num.split(mark)[1].length,
    separator: thousands ? mark : "",
    decimal: thousands ? "." : (mark ?? "."),
  };
}

/** Counts a stat up when it scrolls into view; non-numeric values ("3-4") render as-is. */
export function StatCount({ value }: { value: string | number }) {
  const s = parseStat(value);
  if (!s) return <>{value}</>;
  // data-fx-skip: keeps gsap-fx.js from counting the same number a second time.
  return (
    <span data-fx-skip="">
      <CountUp {...s} duration={2} enableScrollSpy scrollSpyOnce />
    </span>
  );
}

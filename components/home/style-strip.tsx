"use client";

import Link from "next/link";
import { move } from "@/lib/motion";
import { useStoreCategories } from "@/hooks/use-store-categories";

const STYLES = [
  { name: "Salwar Suits", className: "font-light uppercase tracking-[0.12em]" },
  { name: "Maxi Dresses", className: "font-display uppercase text-[0.85em]" },
  { name: "Co-ord Sets", className: "font-black uppercase tracking-tighter" },
  { name: "Skirt Sets", className: "font-bold lowercase tracking-tight" },
  { name: "Long T-shirts", className: "font-semibold uppercase tracking-wide text-[0.8em]" },
];

export default function StyleStrip() {
  const { hrefFor } = useStoreCategories();
  return (
    <nav aria-label="Shop by style" className="overflow-x-clip border-y border-neutral-200">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-12 gap-y-5 px-6 py-9 text-2xl md:justify-between md:px-14 md:text-[28px]">
        {STYLES.map((style, index) => (
          <Link key={style.name} {...move({ x: index % 2 ? 36 : -36 })} href={hrefFor(style.name)} className={`leading-none transition-opacity hover:opacity-50 ${style.className}`}>
            {style.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}

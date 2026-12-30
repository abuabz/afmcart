"use client";

import { useRef, useState } from "react";
import StoreImage from "@/components/store-image";

// A swipeable strip on phones, a two-column grid from tablets up
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [index, setIndex] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const shown = images.length ? images : ["/placeholder.svg"];

  return (
    <div className="relative overflow-hidden rounded-b-[28px] bg-avera-linen md:rounded-none md:bg-transparent">
      <div
        ref={strip}
        onScroll={(event) => setIndex(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
        className={`flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:grid md:gap-1.5 md:overflow-visible [&::-webkit-scrollbar]:hidden ${shown.length > 1 ? "md:grid-cols-2" : ""}`}
      >
        {shown.map((src, position) => (
          <div key={src} className="relative aspect-[4/5] w-full shrink-0 snap-center bg-avera-linen">
            <StoreImage
              src={src}
              alt={position === 0 ? name : `${name}, view ${position + 1}`}
              fill
              priority={position === 0}
              sizes={shown.length > 1 ? "(max-width: 768px) 100vw, 30vw" : "(max-width: 768px) 100vw, 45vw"}
              className={shown.length > 1 ? "object-cover" : "object-cover md:object-contain"}
            />
          </div>
        ))}
      </div>
      {shown.length > 1 && (
        <div className="absolute inset-x-0 bottom-2 flex justify-center md:hidden">
          {shown.map((src, position) => (
            <button
              key={src}
              type="button"
              aria-label={`Show photo ${position + 1}`}
              aria-current={position === index}
              onClick={() => strip.current?.scrollTo({ left: position * strip.current.clientWidth, behavior: "smooth" })}
              className="flex h-8 w-6 items-center justify-center"
            >
              <span className={`h-3 w-3 rounded-full border border-neutral-700 ${position === index ? "bg-neutral-700 ring-2 ring-inset ring-avera-cream" : "bg-avera-cream/40"}`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

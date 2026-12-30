"use client";

import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function ArrowCircle({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-avera-sun text-avera-ink transition-transform duration-300 group-hover:rotate-45",
        className,
      )}
    >
      <ArrowUpRight className="h-4 w-4" strokeWidth={2.25} />
    </span>
  );
}

export function ShopButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex h-[52px] w-fit items-center gap-7 rounded-full bg-avera-ink pl-8 pr-1.5 text-sm text-white transition-colors hover:bg-black"
    >
      {children}
      <ArrowCircle />
    </Link>
  );
}

const TALK_THUMBS = ["/home/look-6.webp", "/home/hero-right.webp", "/home/look-5.webp"];

export function LetsTalk({ className }: { className?: string }) {
  return (
    <Link
      href="/contact"
      className={cn(
        "inline-flex h-[50px] w-fit items-center gap-3 rounded-full bg-avera-sand pl-4 pr-2 text-sm font-medium text-avera-ink transition-colors hover:bg-avera-cream",
        className,
      )}
    >
      Let&rsquo;s Talk
      <ThumbStack images={TALK_THUMBS} />
    </Link>
  );
}

export function ThumbStack({ images, className }: { images: string[]; className?: string }) {
  return (
    <span className="flex -space-x-3" aria-hidden="true">
      {images.map((src) => (
        <Image
          key={src}
          src={src}
          alt=""
          width={36}
          height={36}
          className={cn("h-9 w-9 rounded-full border-2 border-avera-sand object-cover", className)}
        />
      ))}
    </span>
  );
}

export function SeasonPill({ title, note, className }: { title: string; note: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2.5 rounded-full bg-avera-cream py-2 pl-2 pr-5 shadow-lg shadow-black/10", className)}>
      <ThumbStack images={["/home/hero-left.webp", "/home/look-2.webp"]} className="border-avera-cream" />
      <span className="leading-tight">
        <span className="block text-sm font-semibold text-avera-ink">{title}</span>
        <span className="block text-[11px] text-neutral-500">{note}</span>
      </span>
    </div>
  );
}

export function RoundBadge({ text, dark = false, className }: { text: string; dark?: boolean; className?: string }) {
  const id = useId();
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex h-24 w-24 items-center justify-center rounded-full",
        dark ? "bg-avera-ink text-white" : "bg-avera-sun text-avera-ink",
        className,
      )}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow motion-reduce:animate-none">
        <defs>
          <path id={id} d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" />
        </defs>
        <text className="fill-current uppercase" fontSize="8.5" fontWeight="600">
          <textPath href={`#${id}`} textLength="226">{`${text} • ${text} • `}</textPath>
        </text>
      </svg>
      <span className={cn("font-display text-5xl leading-none translate-y-2.5", dark && "text-avera-sun")}>*</span>
    </div>
  );
}

export function Marquee({ text, separator, className }: { text: string; separator: React.ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <span className="sr-only">{text}</span>
      <div aria-hidden="true" data-marquee="" className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center">
            {Array.from({ length: 6 }, (_, index) => (
              <span key={index} className="flex items-center whitespace-nowrap font-display uppercase">
                {text}
                {separator}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function StepArrows({ onPrevious, onNext, label, dark = false }: { onPrevious: () => void; onNext: () => void; label: string; dark?: boolean }) {
  const base = "flex h-12 w-12 items-center justify-center rounded-full border transition-colors";
  return (
    <div className="flex gap-2">
      <button
        type="button"
        onClick={onPrevious}
        aria-label={`Previous ${label}`}
        className={cn(base, dark ? "border-white/25 text-white/60 hover:border-white hover:text-white" : "border-neutral-300 text-neutral-500 hover:border-avera-ink hover:text-avera-ink")}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label={`Next ${label}`}
        className={cn(base, "border-transparent text-avera-sun", dark ? "border-white/25 hover:border-avera-sun" : "bg-avera-ink hover:bg-black")}
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

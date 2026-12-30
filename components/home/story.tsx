"use client";

import { useState } from "react";
import Image from "next/image";
import { site } from "@/lib/site";
import { move, reveal } from "@/lib/motion";
import { SeasonPill, StepArrows } from "./ui";

// Written in the store's own voice. Swap in real customer reviews once there are some.
const NOTES = [
  { text: "We choose pieces we would reach for ourselves: fabric that falls well, colours that flatter, and shapes you can move, sit and celebrate in.", title: "How we choose" },
  { text: "Fit matters more than trends. If you are between sizes or unsure about a colour, ask us before you order and we will help you pick.", title: "Finding your fit" },
  { text: "Every order can be followed online. Use the Track Order page to see where yours is, from the moment we receive it.", title: "After you order" },
];

export default function Story() {
  const [index, setIndex] = useState(0);
  const step = (amount: number) => setIndex((current) => (current + amount + NOTES.length) % NOTES.length);
  const note = NOTES[index];

  return (
    <section className="mx-auto grid max-w-[1440px] gap-3 px-3 py-16 md:px-8 lg:grid-cols-2 lg:py-24">
      <div className="relative h-[460px] overflow-hidden rounded-[32px] bg-avera-sand md:h-[600px] md:rounded-[44px]">
        <span aria-hidden="true" {...move({ y: 130, rotate: -40 })} className="absolute left-[7%] top-[38%] h-20 w-16 rotate-12 bg-avera-cream" />
        <span aria-hidden="true" {...move({ y: -90, rotate: 14 })} className="absolute left-[27%] top-[14%] h-52 w-20 -rotate-2 bg-avera-cream" />
        <span aria-hidden="true" {...move({ y: 170, rotate: 24 })} className="absolute bottom-[16%] right-[14%] h-56 w-20 -rotate-[24deg] bg-avera-cream" />
        <Image
          {...move({ y: 60, grow: 0.08 })}
          sizes="(max-width: 768px) 410px, 540px"
          src="/home/story-model.webp"
          alt="Woman in a marigold embroidered salwar suit"
          width={925}
          height={1400}
          className="absolute left-1/2 top-[7%] h-[135%] w-auto max-w-none -translate-x-1/2"
        />
        <SeasonPill title="Festive picks" note="Made for the big days" className="absolute bottom-5 right-5" />
      </div>

      <div {...reveal("up", 80)} className="flex min-h-[420px] flex-col rounded-[32px] bg-avera-ink p-8 text-white md:rounded-[44px] md:p-16">
        <svg viewBox="0 0 64 54" className="h-14 w-16 shrink-0 fill-avera-sun" aria-hidden="true">
          <path d="M0 0h28v26c0 16-9 26-26 28v-11c8-2 12-7 12-15H0zM36 0h28v26c0 16-9 26-26 28v-11c8-2 12-7 12-15H36z" />
        </svg>
        <p aria-live="polite" className="mt-9 max-w-[500px] text-xl leading-[1.65] md:text-2xl md:leading-[1.65]">{note.text}</p>
        <div className="mt-auto flex items-end justify-between gap-6 pt-10">
          <div>
            <p className="text-lg font-semibold">{note.title}</p>
            <p className="mt-1 text-sm text-white/60">{site.fullName}</p>
          </div>
          <StepArrows dark onPrevious={() => step(-1)} onNext={() => step(1)} label="note" />
        </div>
      </div>
    </section>
  );
}

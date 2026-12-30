"use client";

import type React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AVERA_PATH, AVERA_VIEWBOX } from "@/components/avera-logo";
import { LetsTalk, RoundBadge } from "@/components/home/ui";
import ScrollMotion from "@/components/scroll-motion";
import { move } from "@/lib/motion";
import { useStoreCategories } from "@/hooks/use-store-categories";
import { site } from "@/lib/site";

const aboutLinks = [
  { name: "About us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Instagram", href: site.instagram },
  { name: "Track order", href: "/track-order" },
  { name: "Privacy policy", href: "/privacy" },
  { name: "Terms & conditions", href: "/terms" },
];

export default function Footer() {
  const { hrefFor } = useStoreCategories();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(null);
  const [isSending, setIsSending] = useState(false);

  const productLinks = [
    { name: "Salwar suits", href: hrefFor("Salwar suits") },
    { name: "Maxi dresses", href: hrefFor("Maxi dresses") },
    { name: "Co-ord sets", href: hrefFor("Co-ord sets") },
    { name: "Skirt sets", href: hrefFor("Skirt sets") },
    { name: "New arrivals", href: "/products" },
  ];

  const handleSubscribe = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSending(true);
    setStatus(null);
    try {
      const response = await fetch("/api/v1/customer/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const payload = await response.json();
      if (!response.ok || !payload.success) throw new Error(payload.message);
      setEmail("");
      setStatus({ ok: true, message: "You’re subscribed." });
    } catch (error) {
      setStatus({ ok: false, message: (error instanceof Error && error.message) || "Could not subscribe right now. Try again later." });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <footer className="overflow-x-clip bg-avera-cream px-3 pb-28 pt-12 md:pb-6 md:px-8 md:pt-16">
      <div className="relative isolate mx-auto max-w-[1376px] overflow-hidden rounded-[28px] bg-avera-ink text-white md:rounded-[40px]">
        <div className="relative z-20 grid grid-cols-2 gap-x-6 gap-y-10 px-6 pt-12 md:px-16 md:pt-28 lg:grid-cols-[1fr_1fr_2.2fr_1.9fr]">
          <FooterLinks title="Product" links={productLinks} />
          <FooterLinks title="About us" links={aboutLinks} />

          <div className="col-span-2 lg:col-span-1 lg:col-start-4">
            <h2 className="font-display text-sm uppercase">Subscribe to us</h2>
            <form onSubmit={handleSubscribe} className="mt-5 flex h-[60px] items-center rounded-full border border-white/30 bg-avera-ink/70 pl-6 pr-1.5 focus-within:border-avera-sun">
              <input
                type="email"
                required
                aria-label="Email address"
                placeholder="Email Address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/60"
              />
              <button
                type="submit"
                disabled={isSending}
                aria-label="Subscribe"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-avera-sun text-avera-ink transition-transform hover:rotate-45 disabled:opacity-60"
              >
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
            <p role="status" className={`mt-3 min-h-5 text-sm ${status?.ok ? "text-avera-sun" : "text-red-300"}`}>{status?.message}</p>
          </div>

          <div className="col-span-2 lg:mt-4">
            <LetsTalk />
            <address className="mt-6 space-y-2 text-sm not-italic text-white/80">
              <a href={site.phoneHref} className="block w-fit hover:text-avera-sun">{site.phone}</a>
              <a href={site.mapLink} target="_blank" rel="noreferrer" className="block w-fit hover:text-avera-sun">{site.locality}, Kerala {site.postalCode}</a>
            </address>
          </div>
          <p className="col-span-2 text-xs text-white/70 lg:col-span-1 lg:col-start-4 lg:self-end lg:text-right">
            Copyright © {new Date().getFullYear()} {site.fullName}
          </p>
        </div>

        <div className="relative z-0 mt-8 h-[300px] sm:h-[420px] lg:mt-0 lg:h-[330px]">
          <Image
            {...move({ y: 90 })}
            sizes="(max-width: 1024px) 245px, 500px"
            src="/home/model-footer-red.webp"
            alt=""
            width={814}
            height={1400}
            className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 lg:h-[860px] lg:translate-y-[170px]"
          />
          <RoundBadge text="Explore our product" className="absolute left-[62%] top-0 z-10 hidden h-32 w-32 lg:flex lg:-translate-y-28" />
          <svg viewBox={AVERA_VIEWBOX} aria-hidden="true" {...move({ y: 50 })} className="absolute inset-x-[3%] bottom-0 z-10 w-[94%]">
            <defs>
              <linearGradient id="avera-footer-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.45" stopColor="#fff8e5" />
                <stop offset="1" stopColor="#8b8a88" />
              </linearGradient>
            </defs>
            <path fillRule="evenodd" fill="url(#avera-footer-fade)" d={AVERA_PATH} />
          </svg>
        </div>
      </div>
      <ScrollMotion />
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: Array<{ name: string; href: string }> }) {
  return (
    <div>
      <h2 className="font-display text-sm uppercase">{title}</h2>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.name}>
            <Link href={link.href} className="text-sm text-white/80 transition-colors hover:text-avera-sun">{link.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

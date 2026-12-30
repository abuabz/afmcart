import type { Metadata } from "next";
import { Clock, Instagram, MapPin, MessageCircle, Minus, Phone, Plus } from "lucide-react";
import ContactForm from "@/components/contact-form";
import Footer from "@/components/footer";
import Header from "@/components/light-header";
import PageHero from "@/components/page-hero";
import { ArrowCircle } from "@/components/home/ui";
import { reveal } from "@/lib/motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact us | ${site.fullName}`,
  description: `Call, message or visit ${site.fullName} in ${site.locality}, Kerala.`,
};

const CHANNELS = [
  { icon: Phone, title: "Phone", detail: site.phone, note: "Call us for help with your order", href: site.phoneHref },
  { icon: Instagram, title: "Instagram", detail: "@averafashionstore", note: "See new arrivals and message us", href: site.instagram },
  { icon: MapPin, title: "Store", detail: `${site.locality}, Kerala ${site.postalCode}`, note: "Get directions", href: site.mapLink },
  { icon: Clock, title: "Opening hours", detail: "Call for today’s hours", note: "We are happy to help", href: site.phoneHref },
];

const QUESTIONS = [
  { question: "How do I choose the right size?", answer: "Pick from the sizes shown on each product page. If you are between two sizes, message us before ordering and we will help." },
  { question: "How can I follow my order?", answer: "Open Track Order and enter the mobile number and pincode you used at checkout." },
  { question: "What payment methods do you accept?", answer: "We accept all major credit cards, Paytm, Gpay and cash for in-store purchases." },
  { question: "What if there is a problem with my order?", answer: "Contact us as soon as possible with your order number and we will explain the options for your order." },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
      <Header />
      <main className="overflow-x-clip">
        <PageHero title="Let’s talk" intro="A question about a dress, a size, a colour or a delivery? Call, message or drop in, and we will help you find the right one.">
          <a href={site.phoneHref} className="group inline-flex h-[52px] items-center gap-6 rounded-full bg-avera-ink pl-7 pr-1.5 text-sm text-white transition-colors hover:bg-black">Call now <ArrowCircle /></a>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex h-[52px] items-center gap-2.5 rounded-full bg-avera-cream px-7 text-sm font-medium ring-1 ring-avera-ink transition-colors hover:bg-avera-honey"><MessageCircle className="h-4 w-4" /> WhatsApp us</a>
        </PageHero>

        <section aria-label="Ways to reach us" className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 px-3 pt-3 md:gap-4 md:px-8 md:pt-4 lg:grid-cols-4">
          {CHANNELS.map(({ icon: Icon, title, detail, note, href }, index) => (
            <a key={title} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} {...reveal("up", index * 70)} className="group flex min-h-[190px] flex-col rounded-[24px] bg-avera-linen p-5 md:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-avera-cream group-hover:bg-avera-sun"><Icon className="h-5 w-5" strokeWidth={1.75} /></span>
              <span className="mt-auto pt-6 text-xs text-neutral-600">{title}</span>
              <span className="mt-1 break-words text-[15px] font-semibold leading-snug [word-spacing:0.12em] md:text-lg">{detail}</span>
              <span className="mt-1.5 text-xs leading-relaxed text-neutral-600">{note}</span>
            </a>
          ))}
        </section>

        <section className="mx-auto grid max-w-[1440px] gap-3 px-3 py-16 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-4 lg:py-24">
          <div className="rounded-[28px] bg-avera-sand p-6 md:rounded-[44px] md:p-12">
            <h2 className="font-display text-[7vw] uppercase leading-none md:text-4xl">Send a message</h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-700">This opens WhatsApp with your message ready to send.</p>
            <ContactForm />
          </div>
          <div className="flex flex-col overflow-hidden rounded-[28px] bg-avera-ink text-white md:rounded-[44px]">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              title={`Map showing ${site.fullName}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="min-h-[340px] w-full flex-1 border-0"
            />
            <div className="p-7 md:p-10">
              <h2 className="font-display text-2xl uppercase md:text-3xl">Visit the store</h2>
              <p className="mt-3 text-sm leading-[1.9] text-white/75">{site.fullName}<br />{site.locality}, Malappuram, Kerala {site.postalCode}</p>
              <a href={site.mapLink} target="_blank" rel="noreferrer" className="group mt-6 inline-flex h-[52px] items-center gap-6 rounded-full bg-avera-cream pl-7 pr-1.5 text-sm text-avera-ink">Get directions <ArrowCircle /></a>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1440px] gap-8 px-6 pb-20 md:px-14 lg:grid-cols-[1fr_1.6fr] lg:pb-28">
          <h2 className="font-display text-[8.4vw] uppercase leading-[1.1] md:text-[40px]">Good to<br />know</h2>
          <div>
            {QUESTIONS.map(({ question, answer }) => (
              <details key={question} className="group border-b border-neutral-300">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-base font-semibold md:text-lg [&::-webkit-details-marker]:hidden">
                  {question}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-avera-linen group-open:bg-avera-sun"><Plus className="h-4 w-4 group-open:hidden" /><Minus className="hidden h-4 w-4 group-open:block" /></span>
                </summary>
                <p className="max-w-xl pb-6 text-sm leading-[1.9] text-neutral-600">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

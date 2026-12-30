import Footer from "@/components/footer";
import Header from "@/components/light-header";
import PageHero from "@/components/page-hero";
import { site } from "@/lib/site";

export default function LegalPage({ title, updated, intro, sections, contactNote, children }: {
  title: string;
  updated: string;
  intro: string;
  sections: Array<{ title: string; paragraphs: string[] }>;
  contactNote: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-avera-cream text-avera-ink selection:bg-avera-sun">
      <Header />
      <main className="overflow-x-clip">
        <PageHero title={title} intro={intro}>
          <span className="rounded-full bg-avera-cream px-5 py-2.5 text-sm font-medium ring-1 ring-avera-ink">Last updated {updated}</span>
        </PageHero>
        <div className="mx-auto max-w-[1100px] px-6 py-14 md:px-14 md:py-20">
          <div className="divide-y divide-neutral-200">
            {[...sections, { title: `${sections.length + 1}. Contact us`, paragraphs: [contactNote] }].map((section, index) => (
              <section key={section.title} className="grid gap-3 py-8 md:grid-cols-[1fr_1.7fr] md:gap-12">
                <h2 className="text-lg font-semibold leading-snug">{section.title}</h2>
                <div className="space-y-4 text-[15px] leading-[1.85] text-neutral-700">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {index === sections.length && (
                    <ul className="space-y-1.5">
                      <li>Phone: <a className="font-semibold text-avera-ink underline underline-offset-4" href={site.phoneHref}>{site.phone}</a></li>
                      <li>Instagram: <a className="font-semibold text-avera-ink underline underline-offset-4" href={site.instagram} target="_blank" rel="noreferrer">@averafashionstore</a></li>
                      <li>Store: <a className="font-semibold text-avera-ink underline underline-offset-4" href={site.mapLink} target="_blank" rel="noreferrer">{site.locality}, Malappuram, Kerala {site.postalCode}</a></li>
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
          <p className="mt-8 rounded-2xl bg-avera-linen px-6 py-5 text-sm leading-relaxed text-neutral-700 [&_a]:font-semibold [&_a]:text-avera-ink [&_a]:underline [&_a]:underline-offset-4">{children}</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}

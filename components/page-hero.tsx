import AveraLogo from "@/components/avera-logo";
import { move } from "@/lib/motion";

// The sand panel that opens every inner page
export default function PageHero({ title, intro, children, image }: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  image?: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[1440px] px-3 pt-[92px] md:px-8 md:pt-28">
      <div className={`relative isolate overflow-hidden rounded-[28px] bg-avera-sand md:rounded-[44px] ${image ? "grid md:grid-cols-2" : ""}`}>
        <div className="absolute inset-0 -z-10" {...move({ y: 70, fromTop: true })}>
          <AveraLogo className="absolute -bottom-2 left-1/2 w-[130%] -translate-x-1/2 text-avera-cream md:w-[92%]" />
        </div>
        <div className="px-6 py-12 md:px-14 md:py-20">
          <h1 className="font-display text-[10.5vw] uppercase leading-[1.04] md:text-[52px] lg:text-[68px]">
            <span className="block overflow-hidden"><span className="enter block" style={{ "--enter-y": "100%" } as React.CSSProperties}>{title}</span></span>
          </h1>
          {intro && <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-neutral-700 md:text-base md:leading-[1.8]">{intro}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image}
      </div>
    </section>
  );
}

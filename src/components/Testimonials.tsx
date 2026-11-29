import Link from "next/link";
import type { Testimonial } from "@/content/testimonials";
import { testimonialsNote } from "@/content/testimonials";
import { ArrowRight } from "./Icons";

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

/** A quiet, typographic opening quotation mark. */
export const QuoteMark = ({ className = "h-8 w-10" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 40 32" className={className} fill="currentColor">
    <path d="M0 32V19.2C0 8.6 5.1 2.2 15.4 0l1.8 4C11.6 5.7 8.9 9.3 8.6 14.4H16V32H0Zm22.8 0V19.2C22.8 8.6 27.9 2.2 38.2 0L40 4c-5.6 1.7-8.3 5.3-8.6 10.4h7.4V32H22.8Z" />
  </svg>
);

export function Attribution({ t, light = false }: { t: Pick<Testimonial, "attribution" | "context">; light?: boolean }) {
  return (
    <p className={`text-sm uppercase tracking-[0.16em] ${light ? "text-ivory/70" : "text-stone"}`}>
      <span className={light ? "text-gold-light" : "text-plum"}>{t.attribution}</span>
      {t.context && <span> · {t.context}</span>}
    </p>
  );
}

/** Homepage: one featured quote and up to three supporting cards. */
export default function Testimonials({ items }: { items: Testimonial[] }) {
  const chosen = items.filter((t) => t.showOnHome);
  const list = (chosen.length ? chosen : items).slice(0, 4);
  if (!list.length) return null;
  const [featured, ...rest] = list;

  return (
    <section aria-labelledby="voices-heading" className="relative overflow-hidden bg-aubergine py-20 text-ivory md:py-32">
      <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-plum/40 blur-[120px] glow-drift" />
      <div className="container-site relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow reveal !text-gold-light">In their words</p>
            <h2 id="voices-heading" className="reveal mt-6 max-w-2xl text-4xl md:text-5xl">
              Experiences shared by <em className="font-light italic text-gold-light">patients and families.</em>
            </h2>
          </div>
          <Link href="/patient-experiences" className="btn btn-outline-light reveal shrink-0">Read their experiences <ArrowRight /></Link>
        </div>

        <figure className="reveal mt-14 max-w-4xl md:mt-20" style={d(100)}>
          <QuoteMark className="h-9 w-11 text-gold-light/80" />
          <blockquote className="mt-6 font-serif text-[1.65rem] font-light leading-[1.35] md:text-[2.4rem] md:leading-[1.3]">
            {featured.quote}
          </blockquote>
          <figcaption className="mt-8"><Attribution t={featured} light /></figcaption>
        </figure>

        {rest.length > 0 && (
          <div className={`mt-14 grid gap-5 md:mt-20 ${rest.length > 1 ? "md:grid-cols-2" : ""} ${rest.length > 2 ? "lg:grid-cols-3" : ""}`}>
            {rest.map((t, i) => (
              <figure key={t.id} className="reveal flex flex-col rounded-2xl border border-ivory/15 bg-ivory/[0.04] p-7 md:p-8" style={d(i * 100)}>
                <QuoteMark className="h-5 w-6 text-gold-light/70" />
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-ivory/90">{t.quote}</blockquote>
                <figcaption className="mt-6 border-t border-ivory/10 pt-5"><Attribution t={t} light /></figcaption>
              </figure>
            ))}
          </div>
        )}

        <p className="reveal mt-10 max-w-3xl text-[0.85rem] leading-relaxed text-ivory/55">{testimonialsNote}</p>
      </div>
    </section>
  );
}

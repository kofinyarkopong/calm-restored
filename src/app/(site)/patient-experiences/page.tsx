import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import PageHero from "@/components/PageHero";
import { Attribution, QuoteMark } from "@/components/Testimonials";
import { longAccount, testimonialsNote } from "@/content/testimonials";
import { getTestimonials } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Patient Stories",
  description:
    "Stories and experiences shared by patients and families cared for by Dr Albert Sedohia, Specialist Psychiatrist, at Calm Restored Wellness in Accra, Ghana.",
  alternates: { canonical: "/patient-experiences" },
};

const d = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

export default async function PatientExperiencesPage() {
  const items = await getTestimonials();

  return (
    <>
      <PageHero
        eyebrow="Patient stories"
        title={<>In their <em className="font-light italic text-gold-light">own words.</em></>}
        intro={<p>Patients and families have kindly shared what their care has meant to them. Each account is shared with permission, with names and identifying details removed.</p>}
      />

      {/* Shorter accounts */}
      <section aria-label="Experiences" className="py-16 md:py-28">
        <div className="container-site">
          <div className="columns-1 gap-6 md:columns-2">
            {items.map((t, i) => (
              <figure key={t.id} className="reveal mb-6 break-inside-avoid rounded-2xl border border-gold-light/60 bg-ivory p-7 md:p-9" style={d((i % 2) * 90)}>
                <QuoteMark className="h-6 w-7 text-gold" />
                <blockquote className="mt-5 space-y-4 text-lg leading-relaxed text-plum-ink">
                  {(t.full?.length ? t.full : [t.quote]).map((para, j) => <p key={j}>{para}</p>)}
                </blockquote>
                <figcaption className="mt-7 border-t border-gold-light/50 pt-5"><Attribution t={t} /></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* The long review, as themed excerpts */}
      <section aria-labelledby="account-heading" className="bg-ivory-deep py-16 md:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow reveal">An account in depth</p>
              <h2 id="account-heading" className="reveal mt-6 text-4xl text-plum md:text-5xl">{longAccount.title}.</h2>
              <p className="reveal mt-6 text-lg text-stone" style={d(100)}>{longAccount.intro}</p>
              <div className="reveal mt-6" style={d(160)}><Attribution t={{ attribution: longAccount.attribution }} /></div>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="divide-y divide-gold-light/60 border-y border-gold-light/60">
              {longAccount.sections.map((s, i) => (
                <article key={s.heading} className="reveal grid gap-4 py-9 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-10" style={d((i % 3) * 60)}>
                  <h3 className="font-serif text-2xl leading-snug text-plum-ink">{s.heading}</h3>
                  <div className="space-y-4 text-lg leading-relaxed text-stone">
                    {s.paragraphs.map((p, j) => <p key={j}>&ldquo;{p}&rdquo;</p>)}
                  </div>
                </article>
              ))}
            </div>
            <figure className="reveal mt-12 rounded-2xl bg-aubergine p-8 text-ivory md:p-10">
              <QuoteMark className="h-7 w-9 text-gold-light/80" />
              <blockquote className="mt-5 font-serif text-2xl font-light leading-snug md:text-3xl">{longAccount.closing}</blockquote>
              <figcaption className="mt-7"><Attribution t={{ attribution: longAccount.attribution }} light /></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-label="About these accounts" className="py-10">
        <div className="container-site">
          <p className="max-w-3xl text-[0.9rem] leading-relaxed text-stone">{testimonialsNote}</p>
        </div>
      </section>

      <ContactSection showPhoto={false} heading="Begin your own journey to calm." />
    </>
  );
}

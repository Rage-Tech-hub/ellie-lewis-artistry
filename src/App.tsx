import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BUSINESS, CREDITS, FAQS, GALLERY, IMAGES, SERVICES } from "./content";
import EnquiryForm from "./components/EnquiryForm";
import { Ph, PhBlock } from "./components/Ph";
import { track } from "./track";
import { useScrollProgress, useScrollReveal } from "./hooks/useScrollAnimations";

const btnLightOnDark =
  "inline-flex min-h-14 items-center justify-center rounded-md bg-white px-7 py-4 text-base font-bold text-ink transition hover:bg-paper";
const btnOutlineOnDark =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-md border-2 border-white px-6 py-4 text-base font-bold text-white transition hover:bg-white hover:text-ink";

// Stagger helper: item i starts a little after item i-1.
const stagger = (i: number, step = 90): CSSProperties =>
  ({ "--reveal-delay": `${i * step}ms` }) as CSSProperties;

function PhoneIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function SectionTitle({
  id,
  children,
  dark = false,
  reveal = true,
}: {
  id: string;
  children: ReactNode;
  dark?: boolean;
  reveal?: boolean;
}) {
  return (
    <h2
      id={id}
      data-reveal={reveal ? "up" : undefined}
      className={`max-w-3xl font-display text-2xl uppercase leading-tight md:text-4xl ${dark ? "text-white" : "text-ink"}`}
    >
      {children}
    </h2>
  );
}

export default function App() {
  const [barHidden, setBarHidden] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useScrollReveal();
  useScrollProgress(progressRef);

  // One delegated listener tracks every call, email, CTA and social click.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-track]");
      if (el) track(el.dataset.track as string, { location: el.dataset.loc ?? "unknown" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Hide the sticky bar while the enquiry form is on screen so it never covers the fields.
  useEffect(() => {
    const el = document.getElementById("enquire");
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => setBarHidden(entry.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hero = IMAGES.editorialEyes;

  return (
    <div id="top">
      {/* Reading progress bar */}
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      {/* HEADER (no logo file found: text wordmark until the owner supplies one) */}
      <header className="on-dark bg-ink text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-sm uppercase tracking-[0.14em]">
            Ellie Lewis Artistry
          </a>
          <a
            href={BUSINESS.phoneHref}
            data-track="call_click"
            data-loc="header"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold underline-offset-4 hover:underline"
          >
            <PhoneIcon className="h-4 w-4" />
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
          </a>
        </div>
      </header>

      <main>
        {/* 1. HERO (animates on page load, since it starts in view) */}
        <section className="on-dark bg-ink text-white" aria-labelledby="hero-title">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-12 pt-6 md:grid-cols-[1.1fr_0.9fr] md:items-center md:gap-14 md:pb-20 md:pt-12">
            <div>
              <p data-reveal="up" className="text-xs font-bold uppercase tracking-[0.2em] text-mist sm:text-sm">
                Freelance makeup artist · London
              </p>
              <h1
                id="hero-title"
                data-reveal="up"
                style={stagger(1, 110)}
                className="mt-4 font-display text-[1.85rem] uppercase leading-[1.1] sm:text-5xl lg:text-[3.4rem]"
              >
                Camera-ready makeup for London shoots, film sets and creators
              </h1>
              <p data-reveal="up" style={stagger(2, 110)} className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
                From clean beauty to character looks and prosthetics. Send me your date and the look. I'll tell you if I'm free and what it costs.
              </p>
              <p data-reveal="up" style={stagger(3, 110)} className="mt-2 text-mist">
                Working in London and Liverpool. Available across the UK.
              </p>

              <div data-reveal="up" style={stagger(4, 110)} className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a href="#enquire" className={btnLightOnDark} data-track="cta_click" data-loc="hero">
                  Check my date
                </a>
                <a href={BUSINESS.phoneHref} className={btnOutlineOnDark} data-track="call_click" data-loc="hero">
                  <PhoneIcon />
                  Call {BUSINESS.phoneDisplay}
                </a>
              </div>
              <p data-reveal="up" style={stagger(5, 110)} className="mt-4 text-sm text-mist">
                Free to ask. I reply within <Ph>1 working day</Ph>
              </p>

              <p data-reveal="up" style={stagger(6, 110)} className="mt-7 border-t border-white/20 pt-4 text-sm leading-relaxed text-white/80">
                Trained at Christine Blundell Make-up Academy (CB*MA). Level 3 Diploma in Fashion, Theatre &amp; Media Hair and Make-up.
              </p>
            </div>

            <div data-reveal="scale" style={stagger(2, 120)}>
              <img
                src={hero.src}
                alt={hero.alt}
                width={hero.w}
                height={hero.h}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full rounded-lg object-cover md:aspect-[4/5]"
                style={{ objectPosition: hero.pos }}
              />
            </div>
          </div>
        </section>

        {/* Quick proof strip: all from Instagram bio / site header */}
        <section className="bg-paper" aria-label="At a glance">
          <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-2 px-5 py-5 text-center sm:gap-6 sm:py-6">
            <div data-reveal="up" style={stagger(0, 80)}>
              <dt className="sr-only">Instagram</dt>
              <dd className="font-display text-lg uppercase sm:text-2xl">34K</dd>
              <dd className="text-xs text-muted sm:text-sm">Instagram followers</dd>
            </div>
            <div data-reveal="up" style={stagger(1, 80)}>
              <dt className="sr-only">Experience</dt>
              <dd className="font-display text-lg uppercase sm:text-2xl">Film &amp; TV</dd>
              <dd className="text-xs text-muted sm:text-sm">hair, makeup &amp; SFX</dd>
            </div>
            <div data-reveal="up" style={stagger(2, 80)}>
              <dt className="sr-only">Areas</dt>
              <dd className="font-display text-lg uppercase sm:text-2xl">London · Liverpool</dd>
              <dd className="text-xs text-muted sm:text-sm">and across the UK</dd>
            </div>
          </dl>
        </section>

        {/* 2. PAIN -> SOLUTION */}
        <section className="py-16 md:py-24" aria-labelledby="pain-title">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle id="pain-title">Booking a makeup artist shouldn't feel risky</SectionTitle>
            <p data-reveal="up" className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              Three things often go wrong with makeup bookings. Here's how Ellie works instead.
            </p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                {
                  problem: "Late, or gone on the day",
                  fix: "You book Ellie, not a pool of strangers. One artist and one point of contact from first message to wrap.",
                },
                {
                  problem: "Slow, unclear replies",
                  fix: "One short form with your date, place and job. You get a clear reply on whether she's free and what it costs.",
                },
                {
                  problem: "Not sure they can do your look",
                  fix: "Send references. The portfolio runs from clean beauty to prosthetics, so one booking can cover the whole brief.",
                },
              ].map((c, i) => (
                <article key={c.problem} data-reveal="up" style={stagger(i, 120)} className="rounded-xl bg-paper p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">The problem</p>
                  <h3 className="mt-1 text-lg font-bold">{c.problem}</h3>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-muted">With Ellie</p>
                  <p className="mt-1 leading-relaxed">{c.fix}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. SERVICES */}
        <section className="bg-paper py-16 md:py-24" aria-labelledby="services-title">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle id="services-title">What Ellie can do for your job</SectionTitle>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((s, i) => (
                <article key={s.title} data-reveal="up" style={stagger(i, 80)} className="overflow-hidden rounded-xl bg-white">
                  <img
                    src={s.img.src}
                    alt={s.img.alt}
                    width={s.img.w}
                    height={s.img.h}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                    style={{ objectPosition: s.pos }}
                  />
                  <div className="p-6">
                    <h3 className="font-display text-base uppercase leading-snug">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
                  </div>
                </article>
              ))}
              <article
                data-reveal="up"
                style={stagger(SERVICES.length, 80)}
                className="on-dark flex flex-col justify-center rounded-xl bg-ink p-6 text-white"
              >
                <h3 className="font-display text-base uppercase leading-snug">Not sure what you need?</h3>
                <p className="mt-3 leading-relaxed text-white/85">Tell me the idea. I'll say what it needs and whether I'm free.</p>
                <a href="#enquire" className={`${btnLightOnDark} mt-5`} data-track="cta_click" data-loc="services">
                  Check my date
                </a>
              </article>
            </div>
            <p data-reveal="up" className="mt-8 max-w-2xl text-muted">
              Each quote covers the length of the day, how many people need makeup, the look and travel.{" "}
              <Ph>Add 'from £' prices once Ellie approves them</Ph>
            </p>
          </div>
        </section>

        {/* 4. SOCIAL PROOF */}
        <section className="on-dark bg-ink py-16 text-white md:py-24" aria-labelledby="proof-title">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle id="proof-title" dark>
              Work you can check
            </SectionTitle>
            <p data-reveal="up" className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">
              Recent looks, plus public credits you can look up yourself.
            </p>

            <div className="mt-10 columns-2 gap-3 md:columns-4">
              {GALLERY.map((g, i) => (
                <figure key={g.src} data-reveal="scale" style={stagger(i, 60)} className="mb-3 break-inside-avoid overflow-hidden rounded-lg">
                  <img src={g.src} alt={g.alt} width={g.w} height={g.h} loading="lazy" decoding="async" className="h-auto w-full" />
                </figure>
              ))}
            </div>
            <p className="mt-2">
              <a
                href={BUSINESS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                data-track="portfolio_click"
                data-loc="gallery"
                className="inline-flex min-h-11 items-center font-bold underline underline-offset-4"
              >
                See the full portfolio
              </a>
            </p>

            <div className="mt-14 grid gap-5 sm:grid-cols-2">
              {CREDITS.map((c, i) => (
                <article key={c.title} data-reveal="up" style={stagger(i, 100)} className="rounded-xl border border-white/25 p-6">
                  <h3 className="font-display text-base uppercase leading-snug">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/85">{c.text}</p>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track="social_click"
                    data-loc="credits"
                    className="mt-4 inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4"
                  >
                    {c.cta}
                  </a>
                </article>
              ))}
            </div>

            {/* No real client reviews exist online yet (Facebook page shows 0 reviews, no Google profile found). Never invent any. */}
            <div className="mt-10 grid gap-5 text-ink sm:grid-cols-2">
              <div data-reveal="up" style={stagger(0, 100)}>
                <PhBlock label="Client testimonial 1">
                  Real quote, plus the client's name and job or production. Only use words a client actually said or posted, with their OK.
                </PhBlock>
              </div>
              <div data-reveal="up" style={stagger(1, 100)}>
                <PhBlock label="Client testimonial 2">
                  A second real quote. Good sources: a Google review, an Instagram message or an email you have permission to use.
                </PhBlock>
              </div>
            </div>

            <a href="#enquire" data-reveal="up" className={`${btnLightOnDark} mt-10`} data-track="cta_click" data-loc="proof">
              Check my date
            </a>
          </div>
        </section>

        {/* 5. WHY CHOOSE */}
        <section className="py-16 md:py-24" aria-labelledby="why-title">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle id="why-title">Why book Ellie</SectionTitle>
            <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
              {[
                {
                  t: "Beauty to prosthetics, one artist",
                  d: "Clean beauty, character makeup, SFX and prosthetics, hair and wigs. One booking can cover a mixed brief.",
                },
                {
                  t: "Trained for the job",
                  d: "Trained at Christine Blundell Make-up Academy. Level 3 Diploma in Fashion, Theatre & Media Hair and Make-up.",
                },
                {
                  t: "Used to sets and creators",
                  d: "Film and TV experience as a hair & makeup trainee, plus brand and influencer partnerships.",
                },
                {
                  t: "Clear from the first message",
                  d: "Tell her the date, place and look. She tells you if she's free and what it costs.",
                },
              ].map((w, i) => (
                <div key={w.t} data-reveal="left" style={stagger(i, 100)} className="flex gap-4">
                  <span className="font-display text-3xl leading-none text-mist" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{w.t}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{w.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. HOW IT WORKS */}
        <section className="bg-paper py-16 md:py-24" aria-labelledby="how-title">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle id="how-title">How it works</SectionTitle>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                { t: "Send your date", d: "Date, place and the job. Four quick fields. Add reference photos when you reply." },
                {
                  t: "Get a clear reply",
                  d: (
                    <>
                      Whether she's free, and a written quote, within <Ph>1 working day</Ph>
                    </>
                  ),
                },
                { t: "Confirm and get ready", d: "Say yes, and Ellie turns up ready for your call time." },
              ].map((s, i) => (
                <li key={s.t} data-reveal="up" style={stagger(i, 120)} className="rounded-xl bg-white p-6">
                  <span className="font-display text-4xl leading-none" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. RISK REVERSAL */}
        <section className="py-16 md:py-24" aria-labelledby="risk-title">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 md:items-start">
            <div data-reveal="left">
              <SectionTitle id="risk-title" reveal={false}>
                Low risk to ask
              </SectionTitle>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Asking about a date is free, and you don't have to book. If Ellie isn't free, she'll say so, so you can plan around it.
              </p>
            </div>
            <div data-reveal="right">
              <PhBlock label="Guarantee or policy (owner to approve)">
                Add one real promise Ellie can keep. For example: how date changes are handled, or a look-approval step before the day. Do not publish a
                guarantee that has not been approved.
              </PhBlock>
            </div>
          </div>
        </section>

        {/* 8. FAQ */}
        <section className="bg-paper py-16 md:py-24" aria-labelledby="faq-title">
          <div className="mx-auto max-w-3xl px-5">
            <SectionTitle id="faq-title">Questions people ask</SectionTitle>
            <div className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
              {FAQS.map((f, i) => (
                <details
                  key={f.q}
                  data-reveal="up"
                  style={stagger(i, 60)}
                  className="group py-1"
                  onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && track("faq_open", { question: f.q })}
                >
                  <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3 text-left text-base font-bold md:text-lg">
                    {f.q}
                    <span className="faq-plus text-2xl leading-none transition-transform" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <div className="pb-5 leading-relaxed text-muted">
                    {f.a}
                    {f.ph && (
                      <>
                        {f.a ? " " : ""}
                        <Ph>{f.ph}</Ph>
                      </>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 9. FINAL CTA + NAP */}
        <section id="enquire" className="on-dark bg-ink py-16 text-white md:py-24" aria-labelledby="final-title">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:gap-14">
            <div data-reveal="left">
              <SectionTitle id="final-title" dark reveal={false}>
                Got a date? Check if Ellie is free
              </SectionTitle>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-white/90">
                Tell her the date, place and job. You'll hear back whether she's free and what it costs.
              </p>
              <a href={BUSINESS.phoneHref} className={`${btnOutlineOnDark} mt-6`} data-track="call_click" data-loc="final_cta">
                <PhoneIcon />
                Call {BUSINESS.phoneDisplay}
              </a>

              <address className="mt-10 space-y-2 border-t border-white/25 pt-6 text-base not-italic leading-relaxed text-white/90">
                <p className="font-display text-sm uppercase tracking-[0.14em] text-white">{BUSINESS.name}</p>
                <p>Freelance makeup artist. Service area: London, Liverpool and across the UK.</p>
                <p>
                  Address: no public studio address. <Ph>Add address if a Google Business Profile is set up</Ph>
                </p>
                <p>
                  Phone:{" "}
                  <a className="font-bold underline underline-offset-4" href={BUSINESS.phoneHref} data-track="call_click" data-loc="nap">
                    {BUSINESS.phoneDisplay}
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a className="font-bold underline underline-offset-4" href={`mailto:${BUSINESS.email}`} data-track="email_click" data-loc="nap">
                    {BUSINESS.email}
                  </a>
                </p>
                <p>
                  Hours: <Ph>Add days and hours</Ph>
                </p>
              </address>
            </div>

            <div data-reveal="right" style={stagger(1, 120)}>
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="on-dark bg-black pb-28 pt-8 text-white md:pb-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm md:flex-row md:items-center md:justify-between">
          <p className="text-mist">&copy; {new Date().getFullYear()} Ellie Lewis Artistry</p>
          <nav aria-label="Social media" className="flex flex-wrap gap-x-6">
            {[
              ["Instagram", BUSINESS.instagram],
              ["TikTok", BUSINESS.tiktok],
              ["LinkedIn", BUSINESS.linkedin],
              ["Facebook", BUSINESS.facebook],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-track="social_click"
                data-loc="footer"
                className="inline-flex min-h-11 items-center font-bold underline-offset-4 hover:underline"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      {/* STICKY MOBILE BAR: call + primary action */}
      <div
        className={`on-dark fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-ink p-3 transition-transform duration-200 md:hidden ${
          barHidden ? "invisible translate-y-full" : "translate-y-0"
        }`}
        aria-hidden={barHidden}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
          <a
            href={BUSINESS.phoneHref}
            data-track="call_click"
            data-loc="sticky_bar"
            className="flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-white text-sm font-bold text-white"
          >
            <PhoneIcon className="h-4 w-4" />
            Call
          </a>
          <a href="#enquire" data-track="cta_click" data-loc="sticky_bar" className="flex min-h-12 items-center justify-center rounded-md bg-white text-sm font-bold text-ink">
            Check my date
          </a>
        </div>
      </div>
    </div>
  );
}

"use client";

import type { CSSProperties, MouseEvent } from "react";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useReducedMotion } from "../hooks/use-reduced-motion";
import { Reveal } from "./reveal";

function TimelineTiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (!ref.current || reduced) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({
      rx: (py - 0.5) * -5,
      ry: (px - 0.5) * 6.5,
    });
  }

  function onLeave() {
    setTilt({ rx: 0, ry: 0 });
  }

  const transform = reduced
    ? "none"
    : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) rotate(0.8deg)`;

  return (
    <div
      ref={ref}
      className={className}
      role="presentation"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        transform,
        transition: reduced ? "none" : "transform 0.45s var(--ease-out-quint)",
      }}
    >
      {children}
    </div>
  );
}

function DelightSuccess({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="delight-success flex items-start gap-3" role="status" aria-live="polite">
      <span
        className="delight-success-mark inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--forest-soft)_88%,var(--ochre-soft)_12%)] text-[var(--forest)]"
        aria-hidden
      >
        <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden>
          <path
            d="M3.5 8.5 6.5 11.5 12.5 4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-[var(--forest)]">{title}</span>
        <span className="mt-0.5 block text-sm leading-relaxed text-[var(--ink-muted)]">{detail}</span>
      </span>
    </div>
  );
}

const nav = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#stories", label: "Stories" },
  { href: "#voices", label: "Voices" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact-form", label: "Contact" },
];

const stories = [
  {
    tag: "Home services",
    title: "Ridgeline HVAC",
    outcome:
      "Clear service areas, seasonal tune-up offers, and one-tap calling—booking intent up without adding a complex booking engine.",
    meta: "Relaunch · 5 weeks",
    span: "lg:col-span-7",
  },
  {
    tag: "Professional practice",
    title: "Harbor Dental Collective",
    outcome:
      "Patient-first copy, insurance FAQs up front, and a calm visual system that matches how the front desk already speaks to people.",
    meta: "New site · 6 weeks",
    span: "lg:col-span-5",
  },
] as const;

const voices = [
  {
    quote:
      "They didn’t disappear into jargon. We got a week-by-week plan, plain-language previews, and a site that finally matches how we show up in person.",
    name: "Marisol Vega",
    role: "Owner",
    business: "Vega Tile & Stone",
  },
  {
    quote:
      "I’ve been burned by ‘unlimited revisions’ before. This felt like hiring a small shop that actually reads your emails.",
    name: "James Okonkwo",
    role: "Principal",
    business: "Northline Accounting",
  },
] as const;

const fitLists = {
  yes: [
    "Single-location or small multi-location businesses with a clear offer.",
    "You’re ready to gather photos, proof, and rough pricing—we’ll shape it.",
    "You want something you can grow into, not a fragile drag-and-drop maze.",
  ],
  no: [
    "Marketplaces, heavy custom apps, or logins for thousands of users.",
    "‘Just make it go viral’ without a story or proof to anchor the site.",
    "Shopping for the cheapest page count—we optimize for outcomes, not line items.",
  ],
} as const;

const faqs = [
  {
    q: "Do you write the copy or do we?",
    a: "Both. You bring the facts, voice, and rough notes; we interview, draft, and revise until it sounds like you on your best day—not generic filler.",
  },
  {
    q: "What do we need before kickoff?",
    a: "Logo or wordmark if you have one, a few hero photos, links to any listings you trust, and 45 minutes for a structured kickoff. We’ll give you a short prep list.",
  },
  {
    q: "Can we update the site ourselves later?",
    a: "Yes. You’ll get a handoff with the essentials documented, plus a walkthrough. We can also stay on for light care if you’d rather not touch it.",
  },
  {
    q: "How does pricing work?",
    a: "Scopes are fixed after discovery—no surprise phases. Most brochure-style service sites fall in a predictable band; complex integrations are quoted separately.",
  },
] as const;

const services = [
  {
    title: "Website strategy sprint",
    body: "Audience, offer positioning, and page plan before a single pixel gets pushed.",
    detail: "1 week",
  },
  {
    title: "Conversion-first landing pages",
    body: "Offer pages built for calls, bookings, and quote requests with measurable outcomes.",
    detail: "From 2 pages",
  },
  {
    title: "Service site rebuilds",
    body: "Replace aging DIY sites with a calmer architecture and stronger trust signals.",
    detail: "4-6 weeks",
  },
  {
    title: "Local SEO foundations",
    body: "Structured headings, location content, metadata, and map-ready essentials.",
    detail: "Included",
  },
  {
    title: "Content and proof system",
    body: "Testimonials, before/after framing, and FAQ language customers actually ask.",
    detail: "Modular",
  },
] as const;

const toolStack = [
  "Next.js architecture",
  "Performance budgets",
  "Accessible semantics",
  "Schema and metadata",
  "Form routing",
  "Analytics events",
  "Editorial typography",
  "Conversion copy",
] as const;

const steps = [
  {
    title: "Discovery",
    body: "We map your offer, audience, and the actions you want visitors to take—calls, bookings, quotes.",
  },
  {
    title: "Build",
    body: "Fast, accessible pages with copy you can own. No mystery templates; you see progress weekly.",
  },
  {
    title: "Launch & handoff",
    body: "Hosting, forms, analytics basics, and a short Loom so your team can update the essentials.",
  },
];

const outcomes = [
  {
    title: "Sites that read like your shop window",
    body: "Clear services, proof, and contact paths—so first-time visitors know they’re in the right place.",
    surface: "var(--forest-soft)",
  },
  {
    title: "Built for phones first",
    body: "Most of your customers meet you on a small screen. Layouts and type stay legible without pinch-zoom.",
    surface: "var(--accent-soft)",
  },
  {
    title: "You’re not locked in",
    body: "Clean structure and documentation mean you can grow with us—or hand the keys to someone else.",
    surface: "var(--ochre-soft)",
  },
] as const;

const stepAccent = ["var(--forest)", "var(--accent)", "var(--ochre)"] as const;
const stepInk = [
  "var(--surface)",
  "var(--accent-ink)",
  "var(--ochre-ink)",
] as const;

function sliderScroll(
  ref: React.RefObject<HTMLDivElement | null>,
  direction: "next" | "prev",
) {
  const node = ref.current;
  if (!node) return;
  const amount = Math.max(280, node.clientWidth * 0.82);
  node.scrollBy({
    left: direction === "next" ? amount : -amount,
    behavior: "smooth",
  });
}

export function LandingPage() {
  const reducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const serviceSliderRef = useRef<HTMLDivElement>(null);
  const toolkitSliderRef = useRef<HTMLDivElement>(null);
  const [heroParallax, setHeroParallax] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [bookCallSent, setBookCallSent] = useState(false);
  const bookCallFirstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const p = max > 0 ? el.scrollTop / max : 0;
      setScrollProgress(Math.min(1, Math.max(0, p)));
      setHeaderScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!bookModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [bookModalOpen]);

  useEffect(() => {
    if (!bookModalOpen) return;
    const id = requestAnimationFrame(() => {
      bookCallFirstFieldRef.current?.focus();
    });
    function onKeyDown(ev: KeyboardEvent) {
      if (ev.key === "Escape") {
        setBookModalOpen(false);
        setBookCallSent(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [bookModalOpen]);

  function closeBookModal() {
    setBookModalOpen(false);
    setBookCallSent(false);
  }

  function openBookModal() {
    setBookCallSent(false);
    setBookModalOpen(true);
  }

  function onHeroPointerMove(e: MouseEvent<HTMLElement>) {
    if (reducedMotion || !heroRef.current) return;
    const r = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    setHeroParallax({ x, y });
  }

  function onHeroPointerLeave() {
    setHeroParallax({ x: 0, y: 0 });
  }

  function onContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    setFormSent(true);
  }

  function onBookCallSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.currentTarget.reset();
    setBookCallSent(true);
  }

  return (
    <div className="min-h-full bg-[var(--surface)] text-[var(--ink)]">
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[3px]"
        style={{
          background: "color-mix(in oklch, var(--surface) 85%, var(--hairline) 15%)",
        }}
        aria-hidden
      >
        <div
          className="scroll-progress h-full w-full origin-left bg-[var(--forest)]"
          style={{ "--scroll-p": scrollProgress } as CSSProperties}
        />
      </div>

      <a href="#main" className="skip-link text-sm font-medium">
        Skip to content
      </a>

      <header
        className={`border-[var(--hairline)]/80 border-b bg-[color-mix(in_oklch,var(--surface)_92%,transparent)] backdrop-blur-sm transition-[box-shadow,background-color] duration-300 ${
          headerScrolled
            ? "shadow-[0_12px_40px_-20px_oklch(0.32_0.05_195_/_0.2)]"
            : "shadow-none"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[var(--ink)] transition-colors duration-200 hover:text-[var(--forest)]"
          >
            Anchorfold
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link-anim text-sm text-[var(--ink-muted)] transition-colors duration-200 hover:text-[var(--forest)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            className="btn-press rounded-sm bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-ink)] shadow-[0_1px_0_oklch(0.35_0.08_42_/_0.2)] hover:bg-[var(--accent-hover)]"
            onClick={openBookModal}
          >
            Book a call
          </button>
        </div>
      </header>

      <main id="main">
        <section
          ref={heroRef}
          className="relative overflow-hidden border-[var(--hairline)]/60 border-b"
          aria-labelledby="hero-heading"
          onMouseMove={onHeroPointerMove}
          onMouseLeave={onHeroPointerLeave}
        >
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `translate3d(${heroParallax.x * 32}px, ${heroParallax.y * 24}px, 0)`,
                    transition: "transform 0.65s var(--ease-out-quint)",
                  }
            }
          >
            <div
              className="hero-blob-idle absolute -right-24 top-10 h-72 w-72 rounded-full bg-[var(--accent-soft)] opacity-70 blur-3xl motion-reduce:opacity-40"
            />
            <div
              className="hero-blob-idle absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-[var(--forest-soft)] opacity-60 blur-3xl motion-reduce:opacity-35"
            />
            <div
              className="hero-blob-idle absolute bottom-24 right-1/3 h-40 w-40 rounded-full bg-[var(--ochre-soft)] opacity-50 blur-3xl motion-reduce:opacity-28"
            />
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16 lg:px-8 lg:py-24">
            <div className="max-w-2xl space-y-8">
              <p
                className="hero-line font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.22em] text-[var(--forest)]"
                style={{ "--stagger": "0" } as CSSProperties}
              >
                Web studio for small business
              </p>
              <h1
                id="hero-heading"
                className="hero-line font-[family-name:var(--font-display)] text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-[var(--ink)]"
                style={{ "--stagger": "1" } as CSSProperties}
              >
                A website that earns{" "}
                <span className="inline-block text-[var(--forest)] transition-transform duration-300 ease-out motion-safe:hover:scale-[1.04]">
                  trust
                </span>{" "}
                before the first handshake.
              </h1>
              <p
                className="hero-line max-w-[52ch] text-lg leading-[1.65] text-[var(--ink-muted)]"
                style={{ "--stagger": "2" } as CSSProperties}
              >
                We plan, write, design, and ship sites for owners who are great at what they do—and
                tired of patching together DIY tools. You get a calm process and a site you’re proud
                to hand someone on a phone.
              </p>
              <p className="max-w-[50ch] text-sm leading-relaxed text-[var(--ink-faint)]">
                When you reach out, a human reads it—usually the same person who helps steer the
                build.
              </p>
              <div
                className="hero-line flex flex-wrap items-center gap-4"
                style={{ "--stagger": "3" } as CSSProperties}
              >
                <button
                  type="button"
                  className="btn-press inline-flex items-center justify-center rounded-sm bg-[var(--forest)] px-5 py-3 text-sm font-medium text-[var(--surface)] shadow-[0_1px_0_oklch(0.22_0.05_195_/_0.35)] hover:bg-[var(--forest-hover)]"
                  onClick={openBookModal}
                >
                  Start a project
                </button>
                <Link
                  href="#work"
                  className="text-sm font-medium text-[var(--ochre)] underline decoration-[var(--ochre)]/40 underline-offset-4 transition-colors hover:text-[var(--ochre-ink)] hover:decoration-[var(--ochre)]"
                >
                  See what we deliver
                </Link>
              </div>
            </div>

            <div className="relative lg:pb-2">
              <TimelineTiltCard className="relative">
                <div className="rounded-sm border border-[color-mix(in_oklch,var(--hairline)_75%,var(--forest)_12%)] bg-[color-mix(in_oklch,var(--card)_88%,var(--forest-soft)_12%)] p-6 shadow-[0_24px_60px_-28px_oklch(0.35_0.05_195_/_0.28)] motion-reduce:shadow-none">
                <p className="font-[family-name:var(--font-display)] text-sm font-medium text-[var(--ink)]">
                  Typical timeline
                </p>
                <p className="mt-3 text-4xl font-semibold tabular-nums text-[var(--forest)]">
                  4–6 weeks
                </p>
                <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                  From kickoff to launch for most single-location service businesses. Rush support
                  available when you have a hard date.
                </p>
                <dl className="mt-8 grid gap-4 border-[color-mix(in_oklch,var(--hairline)_70%,var(--accent)_18%)] border-t border-dashed pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-medium uppercase tracking-wide text-[var(--forest)]">
                      Discovery
                    </dt>
                    <dd className="text-sm font-medium text-[var(--ink)]">Week 1</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-medium uppercase tracking-wide text-[var(--accent-hover)]">
                      Build & revise
                    </dt>
                    <dd className="text-sm font-medium text-[var(--ink)]">Weeks 2–5</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-xs font-medium uppercase tracking-wide text-[var(--ochre)]">
                      Launch
                    </dt>
                    <dd className="text-sm font-medium text-[var(--ink)]">Week 6</dd>
                  </div>
                </dl>
                </div>
              </TimelineTiltCard>
              <p
                className="hero-watermark pointer-events-none absolute -bottom-6 -left-4 hidden font-[family-name:var(--font-display)] text-[clamp(4rem,12vw,7rem)] font-semibold leading-none text-[color-mix(in_oklch,var(--forest)_16%,var(--surface))] lg:block"
                aria-hidden
              >
                01
              </p>
            </div>
          </div>
        </section>

        <section
          id="work"
          className="border-[var(--hairline)]/50 border-b bg-[var(--section-work)]"
          aria-labelledby="work-heading"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="reveal-block max-w-2xl space-y-4">
              <span
                className="section-rule block h-1 w-11 rounded-full bg-[var(--accent)]"
                aria-hidden
              />
              <h2
                id="work-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
              >
                What you get
              </h2>
              <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                Three commitments we bring to every build—so you’re not buying a theme, you’re buying
                a storefront that works.
              </p>
            </Reveal>

            <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12">
            {outcomes.map((item, i) => (
              <Reveal key={item.title} as="li" className="reveal-block" delayMs={i * 70}>
                <div
                  className="card-lift space-y-3 rounded-sm border border-[color-mix(in_oklch,var(--hairline)_82%,var(--forest)_8%)] p-6 shadow-[0_12px_40px_-24px_oklch(0.4_0.04_195_/_0.2)]"
                  style={{ background: item.surface }}
                >
                  <p className="font-[family-name:var(--font-display)] text-xl font-medium text-[var(--ink)]">
                    {item.title}
                  </p>
                  <p className="max-w-prose text-[var(--ink-muted)] leading-relaxed">{item.body}</p>
                </div>
              </Reveal>
            ))}
            </ul>
          </div>
        </section>

        <section
          id="services"
          className="border-[var(--hairline)]/50 border-b bg-[var(--surface)]"
          aria-labelledby="services-heading"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="reveal-block max-w-2xl space-y-4">
              <span
                className="section-rule block h-1 w-11 rounded-full bg-[var(--forest)]"
                aria-hidden
              />
              <h2
                id="services-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
              >
                Services slider
              </h2>
              <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                Scroll through core service modules. Use arrows on desktop or swipe on touch devices.
              </p>
            </Reveal>
            <div className="mt-10 flex items-center justify-end gap-3">
              <button
                type="button"
                className="btn-press rounded-sm border border-[var(--hairline)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--ink)]"
                onClick={() => sliderScroll(serviceSliderRef, "prev")}
              >
                Prev
              </button>
              <button
                type="button"
                className="btn-press rounded-sm border border-[var(--hairline)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--ink)]"
                onClick={() => sliderScroll(serviceSliderRef, "next")}
              >
                Next
              </button>
            </div>
            <div
              ref={serviceSliderRef}
              className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:thin]"
              aria-label="Service slider"
            >
              {services.map((service) => (
                <article
                  key={service.title}
                  className="card-lift min-w-[82%] snap-start rounded-sm border border-[var(--hairline)] bg-[color-mix(in_oklch,var(--card)_92%,var(--accent-soft)_8%)] p-6 sm:min-w-[46%] lg:min-w-[32%]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ochre)]">
                    {service.detail}
                  </p>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink)]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[var(--ink-muted)] leading-relaxed">{service.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="process"
          className="border-[var(--hairline)]/60 border-y bg-[var(--section-process)]"
          aria-labelledby="process-heading"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="reveal-block max-w-2xl space-y-4">
              <span
                className="section-rule block h-1 w-11 rounded-full bg-[var(--forest)]"
                aria-hidden
              />
              <h2
                id="process-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
              >
                How we work together
              </h2>
              <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                No black box. You always know what’s happening next—and why it matters for your
                customers.
              </p>
            </Reveal>

            <ol className="mt-16 grid gap-12 lg:grid-cols-3 lg:gap-10">
              {steps.map((step, i) => (
              <Reveal key={step.title} as="li" className="reveal-block" delayMs={i * 80}>
                  <div className="step-row space-y-4">
                    <p
                      className="step-pill inline-flex min-h-9 min-w-9 items-center justify-center rounded-full px-2 font-[family-name:var(--font-display)] text-sm font-semibold tabular-nums"
                      style={{
                        background: stepAccent[i],
                        color: stepInk[i],
                      }}
                    >
                      {i + 1}
                    </p>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-medium text-[var(--ink)]">
                      {step.title}
                    </h3>
                    <p className="max-w-prose text-[var(--ink-muted)] leading-relaxed">{step.body}</p>
                  </div>
              </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="stories"
          className="border-[var(--hairline)]/50 border-b bg-[var(--surface)]"
          aria-labelledby="stories-heading"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="reveal-block max-w-2xl space-y-4">
              <span
                className="section-rule block h-1 w-11 rounded-full bg-[var(--ochre)]"
                aria-hidden
              />
              <h2
                id="stories-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
              >
                Recent launches
              </h2>
              <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                Two snapshots of how we translate real businesses into clear, credible pages—names
                adjusted for privacy where needed.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
              {stories.map((story, i) => (
                <Reveal
                  key={story.title}
                  className={`reveal-block ${story.span}`}
                  delayMs={i * 90}
                >
                  <article className="card-lift flex h-full flex-col rounded-sm border border-[color-mix(in_oklch,var(--hairline)_78%,var(--ochre)_10%)] bg-[color-mix(in_oklch,var(--card)_94%,var(--ochre-soft)_6%)] p-6 sm:p-8 shadow-[0_14px_44px_-26px_oklch(0.38_0.05_72_/_0.22)]">
                    <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ochre)]">
                      {story.tag}
                    </p>
                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--ink)]">
                      {story.title}
                    </h3>
                    <p className="mt-4 max-w-prose flex-1 text-[var(--ink-muted)] leading-relaxed">
                      {story.outcome}
                    </p>
                    <p className="mt-6 text-sm font-medium text-[var(--forest)]">{story.meta}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="voices"
          className="border-[var(--hairline)]/50 border-b bg-[var(--section-work)]"
          aria-labelledby="voices-heading"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="reveal-block max-w-2xl space-y-4">
              <span
                className="section-rule block h-1 w-11 rounded-full bg-[var(--accent)]"
                aria-hidden
              />
              <h2
                id="voices-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
              >
                What owners say
              </h2>
              <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                Word of mouth still runs small business. These are the kinds of notes we work to earn.
              </p>
            </Reveal>

            <ul className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
              {voices.map((v, i) => (
                <Reveal key={v.name} as="li" className="reveal-block" delayMs={i * 75}>
                  <figure className="flex h-full flex-col border-t-2 border-[color-mix(in_oklch,var(--forest)_35%,var(--hairline)_65%)] pt-8">
                    <blockquote className="font-[family-name:var(--font-display)] text-xl font-medium leading-snug text-[var(--ink)] sm:text-2xl">
                      “{v.quote}”
                    </blockquote>
                    <figcaption className="mt-6 text-sm text-[var(--ink-muted)]">
                      <span className="font-medium text-[var(--ink)]">{v.name}</span>
                      <span className="text-[var(--ink-faint)]"> · </span>
                      {v.role}, {v.business}
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="toolkit"
          className="border-[var(--hairline)]/50 border-b bg-[var(--surface)]"
          aria-labelledby="toolkit-heading"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="reveal-block max-w-2xl space-y-4">
              <span
                className="section-rule block h-1 w-11 rounded-full bg-[var(--forest)]"
                aria-hidden
              />
              <h2
                id="toolkit-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
              >
                Capability slider
              </h2>
              <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                The practical stack behind strategy, implementation, and launch.
              </p>
            </Reveal>
            <div className="mt-10 flex items-center justify-end gap-3">
              <button
                type="button"
                className="btn-press rounded-sm border border-[var(--hairline)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--ink)]"
                onClick={() => sliderScroll(toolkitSliderRef, "prev")}
              >
                Prev
              </button>
              <button
                type="button"
                className="btn-press rounded-sm border border-[var(--hairline)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--ink)]"
                onClick={() => sliderScroll(toolkitSliderRef, "next")}
              >
                Next
              </button>
            </div>
            <div
              ref={toolkitSliderRef}
              className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:thin]"
              aria-label="Capability slider"
            >
              {toolStack.map((tool) => (
                <article
                  key={tool}
                  className="card-lift min-w-[70%] snap-start rounded-sm border border-[var(--hairline)] bg-[color-mix(in_oklch,var(--card)_92%,var(--forest-soft)_8%)] p-6 sm:min-w-[38%] lg:min-w-[24%]"
                >
                  <p className="font-[family-name:var(--font-display)] text-lg font-medium text-[var(--ink)]">
                    {tool}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="fit"
          className="bg-[var(--surface)]"
          aria-labelledby="fit-heading"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="reveal-block max-w-2xl space-y-4">
              <span
                className="section-rule block h-1 w-11 rounded-full bg-[var(--forest)]"
                aria-hidden
              />
              <h2
                id="fit-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
              >
                Who we do our best work for
              </h2>
              <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                Fit matters. We’d rather point you elsewhere than force a project that won’t serve
                you—or your customers.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
              <Reveal className="reveal-block" delayMs={0}>
                <div className="rounded-sm bg-[color-mix(in_oklch,var(--forest-soft)_55%,var(--card)_45%)] p-8">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--forest)]">
                    Great fit
                  </h3>
                  <ul className="mt-5 space-y-3 text-[var(--ink-muted)]">
                    {fitLists.yes.map((line) => (
                      <li key={line} className="max-w-prose leading-relaxed">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal className="reveal-block" delayMs={80}>
                <div className="rounded-sm bg-[color-mix(in_oklch,var(--accent-soft)_45%,var(--card)_55%)] p-8">
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--accent-hover)]">
                    Usually not a fit
                  </h3>
                  <ul className="mt-5 space-y-3 text-[var(--ink-muted)]">
                    {fitLists.no.map((line) => (
                      <li key={line} className="max-w-prose leading-relaxed">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section
          id="faq"
          className="border-[var(--hairline)]/60 border-y bg-[var(--section-process)]"
          aria-labelledby="faq-heading"
        >
          <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="reveal-block space-y-4">
              <span
                className="section-rule block h-1 w-11 rounded-full bg-[var(--ochre)]"
                aria-hidden
              />
              <h2
                id="faq-heading"
                className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
              >
                Common questions
              </h2>
              <p className="text-lg leading-relaxed text-[var(--ink-muted)]">
                Straight answers—if yours isn’t here, bring it on the call.
              </p>
            </Reveal>

            <div className="mt-12 space-y-0">
              {faqs.map((item, i) => (
                <Reveal key={item.q} className="reveal-block" delayMs={i * 55}>
                  <details className="faq-details group border-[var(--hairline)]/90 border-b py-5 first:border-t">
                    <summary className="flex cursor-pointer items-start justify-between gap-4 text-left font-[family-name:var(--font-display)] text-base font-medium text-[var(--ink)]">
                      <span className="pt-0.5">{item.q}</span>
                      <span
                        className="faq-chevron mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklch,var(--surface)_70%,var(--forest-soft)_30%)] text-sm text-[var(--forest)]"
                        aria-hidden
                      >
                        {"\u25BE"}
                      </span>
                    </summary>
                    <p className="mt-4 max-w-prose text-[var(--ink-muted)] leading-relaxed">
                      {item.a}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact-form"
          className="border-[var(--hairline)]/50 border-b bg-[var(--surface)]"
          aria-labelledby="contact-form-heading"
        >
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
              <Reveal className="reveal-block space-y-4">
                <span
                  className="section-rule block h-1 w-11 rounded-full bg-[var(--accent)]"
                  aria-hidden
                />
                <h2
                  id="contact-form-heading"
                  className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
                >
                  Contact us
                </h2>
                <p className="max-w-[52ch] text-lg leading-relaxed text-[var(--ink-muted)]">
                  Share your goals, timeline, and what is currently not working. We will reply with a
                  practical next step.
                </p>
                <p className="text-sm text-[var(--ink-faint)]">
                  Response time: usually within one business day.
                </p>
              </Reveal>

              <Reveal className="reveal-block" delayMs={70}>
                <form
                  className="delight-form space-y-5 rounded-sm border border-[var(--hairline)] bg-[color-mix(in_oklch,var(--card)_94%,var(--accent-soft)_6%)] p-6 sm:p-8"
                  onSubmit={onContactSubmit}
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm text-[var(--ink)]">
                      Name
                      <input
                        required
                        name="name"
                        type="text"
                        className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                        placeholder="Your name"
                      />
                    </label>
                    <label className="grid gap-2 text-sm text-[var(--ink)]">
                      Email
                      <input
                        required
                        name="email"
                        type="email"
                        className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                        placeholder="name@business.com"
                      />
                    </label>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm text-[var(--ink)]">
                      Business
                      <input
                        required
                        name="business"
                        type="text"
                        className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                        placeholder="Business name"
                      />
                    </label>
                    <label className="grid gap-2 text-sm text-[var(--ink)]">
                      Timeline
                      <select
                        name="timeline"
                        className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                        defaultValue=""
                        required
                      >
                        <option value="" disabled>
                          Select one
                        </option>
                        <option>Need it in under 1 month</option>
                        <option>1 to 2 months</option>
                        <option>Exploring for later this quarter</option>
                      </select>
                    </label>
                  </div>

                  <label className="grid gap-2 text-sm text-[var(--ink)]">
                    What are you trying to improve?
                    <textarea
                      required
                      name="message"
                      rows={5}
                      className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                      placeholder="Tell us about your current site and what success looks like."
                    />
                  </label>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
                    <button
                      type="submit"
                      className="btn-press shrink-0 rounded-sm bg-[var(--forest)] px-5 py-3 text-sm font-medium text-[var(--surface)] hover:bg-[var(--forest-hover)]"
                    >
                      Send request
                    </button>
                    {formSent ? (
                      <DelightSuccess
                        title="Request received."
                        detail="We reply with clear next steps—not a generic deck. If we need a bit longer to be useful, we will say so."
                      />
                    ) : (
                      <p className="text-sm text-[var(--ink-faint)] sm:pt-2">No spam. No generic sales funnel.</p>
                    )}
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
          aria-labelledby="contact-heading"
        >
          <Reveal className="reveal-block">
            <div className="cta-panel rounded-sm border border-[color-mix(in_oklch,var(--forest)_55%,var(--hairline)_45%)] bg-[var(--forest)] px-6 py-12 text-[var(--surface)] shadow-[0_28px_64px_-28px_oklch(0.28_0.06_195_/_0.55)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-xl space-y-4">
                  <h2
                    id="contact-heading"
                    className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight sm:text-4xl"
                  >
                    Tell us what you’re building
                  </h2>
                  <p className="text-lg leading-relaxed text-[var(--surface)]/85">
                    20 minutes, no pitch deck. We’ll ask about your customers, your offer, and what
                    a win looks like in the next quarter.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="mailto:hello@anchorfold.example"
                    className="btn-press inline-flex items-center justify-center rounded-sm bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                  >
                    Email hello@anchorfold.example
                  </a>
                  <span className="text-sm text-[color-mix(in_oklch,var(--surface)_72%,var(--ochre-soft)_28%)]">
                    Or call{" "}
                    <a
                      className="font-medium text-[var(--surface)] underline decoration-[var(--ochre)]/55 underline-offset-4 transition-colors hover:decoration-[var(--ochre)]"
                      href="tel:+15550010203"
                    >
                      (555) 001-0203
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {bookModalOpen ? (
        <div
          className="fixed inset-0 z-[200] flex items-end justify-center p-4 sm:items-center"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 border-0 bg-[color-mix(in_oklch,var(--ink)_22%,transparent)] backdrop-blur-[2px] motion-reduce:backdrop-blur-none"
            aria-label="Close booking dialog"
            onClick={closeBookModal}
          />
          <div
            className="book-modal-panel relative z-10 w-full max-w-lg rounded-sm border border-[var(--hairline)] bg-[var(--card)] p-6 shadow-[0_28px_80px_-32px_oklch(0.28_0.06_195_/_0.55)] sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-call-title"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.18em] text-[var(--forest)]">
                  Intro call
                </p>
                <h2
                  id="book-call-title"
                  className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--ink)]"
                >
                  Book a call
                </h2>
                <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-[var(--ink-muted)]">
                  20 minutes. Tell us what you are building and we will suggest a sensible first step.
                </p>
              </div>
              <button
                type="button"
                className="btn-press -mr-1 -mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] text-lg leading-none text-[var(--ink)]"
                onClick={closeBookModal}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form className="delight-form mt-6 space-y-4" onSubmit={onBookCallSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm text-[var(--ink)]">
                  Name
                  <input
                    ref={bookCallFirstFieldRef}
                    required
                    name="book-name"
                    type="text"
                    autoComplete="name"
                    className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                    placeholder="Your name"
                  />
                </label>
                <label className="grid gap-1.5 text-sm text-[var(--ink)]">
                  Email
                  <input
                    required
                    name="book-email"
                    type="email"
                    autoComplete="email"
                    className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                    placeholder="you@business.com"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-1.5 text-sm text-[var(--ink)]">
                  Phone
                  <input
                    name="book-phone"
                    type="tel"
                    autoComplete="tel"
                    className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                    placeholder="Optional"
                  />
                </label>
                <label className="grid gap-1.5 text-sm text-[var(--ink)]">
                  Business
                  <input
                    required
                    name="book-business"
                    type="text"
                    autoComplete="organization"
                    className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                    placeholder="Business name"
                  />
                </label>
              </div>
              <label className="grid gap-1.5 text-sm text-[var(--ink)]">
                Preferred time
                <select
                  name="book-slot"
                  className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Choose a window
                  </option>
                  <option>Morning (9am–12pm local)</option>
                  <option>Afternoon (12pm–4pm local)</option>
                  <option>Late afternoon (4pm–6pm local)</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-sm text-[var(--ink)]">
                What should we know?
                <textarea
                  name="book-notes"
                  rows={3}
                  className="rounded-sm border border-[var(--hairline)] bg-[var(--surface)] px-3 py-2.5 outline-none transition-colors focus:border-[var(--forest)]"
                  placeholder="Current site link, goals, or deadlines."
                />
              </label>
              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  className="btn-press w-full rounded-sm bg-[var(--forest)] px-5 py-3 text-sm font-medium text-[var(--surface)] hover:bg-[var(--forest-hover)] sm:w-auto"
                >
                  Request call
                </button>
                {bookCallSent ? (
                  <DelightSuccess
                    title="Nice—your call is queued."
                    detail="We will email a few time options. Pick one that fits; if none do, reply and we will adjust."
                  />
                ) : (
                  <p className="text-sm text-[var(--ink-faint)]">
                    Or use the{" "}
                    <Link
                      href="#contact-form"
                      className="font-medium text-[var(--forest)] underline decoration-[var(--forest)]/35 underline-offset-2 hover:decoration-[var(--forest)]"
                      onClick={closeBookModal}
                    >
                      contact form
                    </Link>
                    .
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <footer className="border-[color-mix(in_oklch,var(--hairline)_75%,var(--forest)_12%)] border-t bg-[color-mix(in_oklch,var(--surface)_92%,var(--forest-soft)_8%)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-sm text-[var(--ink-muted)]">
            © {new Date().getFullYear()}{" "}
            <span className="font-medium text-[var(--forest)]">Anchorfold</span>. Crafted sites for
            small businesses.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap gap-6 text-sm text-[var(--ink-muted)]">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link-anim text-[var(--ink-muted)] transition-colors hover:text-[var(--forest)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}

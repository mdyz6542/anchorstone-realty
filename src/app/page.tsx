import Link from "next/link";
import { supabase } from "@/lib/supabase";
import ListingCard from "@/components/ListingCard";
import Reveal from "@/components/Reveal";
import CountUp from "@/components/CountUp";
import type { Listing } from "@/lib/supabase";

async function getFeaturedListings(): Promise<Listing[]> {
  const { data } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);
  return data ?? [];
}

const stats = [
  { value: 10, suffix: "+", label: "Years in the local market" },
  { value: 214, suffix: "+", label: "Homes sold" },
  { value: 18, suffix: " days", label: "Average time to close" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
];

const steps = [
  {
    number: "01",
    title: "Tell us what you're after",
    body: "Budget, neighborhood, must-haves — a quick conversation with an agent sets the direction.",
  },
  {
    number: "02",
    title: "Tour with confidence",
    body: "We line up showings for homes that actually fit, so you're not wasting weekends.",
  },
  {
    number: "03",
    title: "Make your offer",
    body: "We handle the paperwork and negotiation, and explain every clause in plain English.",
  },
  {
    number: "04",
    title: "Close and move in",
    body: "From inspection to final walkthrough, we're with you until the keys are in your hand.",
  },
];

const testimonials = [
  {
    quote:
      "They found us a place in three weeks that checked every box we had — and a few we didn't know we needed.",
    name: "Priya & Sam Osei",
    role: "Bought in Rivertown",
  },
  {
    quote:
      "No pressure, no runaround. Just straight answers every time we called, even after hours.",
    name: "Daniel Whitfield",
    role: "Sold in Cedar Falls",
  },
  {
    quote:
      "First-time buyer here — they explained every single step and never made me feel behind.",
    name: "Mara Lindqvist",
    role: "Bought in Millbrook",
  },
];

export default async function Home() {
  const listings = await getFeaturedListings();

  return (
    <div className="overflow-x-hidden">
      <section className="relative overflow-hidden border-b border-navy/10 bg-navy text-cream">
        <div
          aria-hidden
          className="animate-drift pointer-events-none absolute -top-24 right-[-10%] h-96 w-96 rounded-full bg-gold/20 blur-3xl"
        />
        <div
          aria-hidden
          className="animate-drift pointer-events-none absolute bottom-[-20%] left-[-5%] h-72 w-72 rounded-full bg-cream/10 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />
        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="animate-fade-up font-mono text-sm uppercase tracking-widest text-gold">
            Anchorstone Realty
          </p>
          <h1
            className="animate-fade-up mt-4 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl"
            style={{ animationDelay: "0.1s" }}
          >
            Find a home that&apos;s built to last.
          </h1>
          <p
            className="animate-fade-up mt-6 max-w-xl text-lg text-cream/70"
            style={{ animationDelay: "0.2s" }}
          >
            We help buyers and sellers navigate the market with clear guidance,
            local expertise, and listings you can trust.
          </p>
          <div
            className="animate-fade-up mt-10 flex gap-4"
            style={{ animationDelay: "0.3s" }}
          >
            <Link
              href="/listings"
              className="rounded-md bg-gold px-6 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold/90 hover:shadow-lg hover:shadow-gold/20"
            >
              Browse Listings
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-cream/30 px-6 py-3 text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream/10"
            >
              Talk to an Agent
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-navy/10 bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100}>
              <div className="text-center sm:text-left">
                <p className="text-3xl font-semibold text-gold sm:text-4xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <Reveal>
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-semibold">Featured Listings</h2>
            <Link href="/listings" className="text-sm font-medium text-gold hover:underline">
              View all &rarr;
            </Link>
          </div>
        </Reveal>

        {listings.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing, i) => (
              <Reveal key={listing.id} delay={i * 100}>
                <ListingCard listing={listing} />
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-lg border border-dashed border-navy/20 p-10 text-center text-muted">
            No listings yet — check back soon.
          </p>
        )}
      </section>

      <section className="border-t border-navy/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="text-2xl font-semibold">How it works</h2>
            <p className="mt-2 max-w-xl text-muted">
              A straightforward path from first call to closing day.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 100}>
                <div className="group">
                  <p className="font-mono text-sm text-gold transition-transform duration-300 group-hover:translate-x-1">
                    {step.number}
                  </p>
                  <h3 className="mt-3 font-semibold text-navy">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-20 sm:grid-cols-3">
          {[
            {
              title: "Local Expertise",
              body: "Deep knowledge of the neighborhoods we serve, so you know exactly what you're buying into.",
            },
            {
              title: "Straightforward Process",
              body: "No jargon, no surprises — we walk you through every step from offer to closing.",
            },
            {
              title: "Trusted Listings",
              body: "Every property is vetted and kept up to date, so what you see is what you get.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="rounded-lg border border-navy/10 bg-white p-6 transition-shadow duration-300 hover:shadow-md">
                <h3 className="font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-navy/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <Reveal>
            <h2 className="text-2xl font-semibold">What clients say</h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 100}>
                <figure className="flex h-full flex-col rounded-lg border border-navy/10 bg-cream/60 p-6 transition-transform duration-300 hover:-translate-y-1">
                  <blockquote className="flex-1 text-sm text-navy/80">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-4 text-sm">
                    <span className="font-semibold text-navy">{t.name}</span>
                    <span className="text-muted"> &middot; {t.role}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-navy text-cream">
        <Reveal>
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Ready to find your next home?</h2>
              <p className="mt-2 max-w-md text-cream/70">
                Reach out today and an Anchorstone agent will get back to you within one business day.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold/90 hover:shadow-lg hover:shadow-gold/20"
            >
              Talk to an Agent
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

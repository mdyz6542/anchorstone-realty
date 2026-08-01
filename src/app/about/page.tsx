export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold">About Anchorstone Realty</h1>
      <p className="mt-6 text-navy/80">
        Anchorstone Realty was founded on a simple idea: buying or selling a home
        shouldn&apos;t feel overwhelming. Our agents combine deep local market
        knowledge with a straightforward, no-pressure approach — so you always
        know where you stand.
      </p>
      <p className="mt-4 text-navy/80">
        Whether you&apos;re a first-time buyer, upsizing for a growing family, or
        listing a property you&apos;ve loved for years, we treat every transaction
        with the same care and attention to detail.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
        {[
          { stat: "10+", label: "Years in the local market" },
          { stat: "200+", label: "Homes sold" },
          { stat: "4.9/5", label: "Average client rating" },
        ].map((item) => (
          <div key={item.label} className="rounded-lg border border-navy/10 bg-white p-6 text-center">
            <p className="text-2xl font-semibold text-gold">{item.stat}</p>
            <p className="mt-1 text-sm text-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

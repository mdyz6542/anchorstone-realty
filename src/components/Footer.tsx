export default function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-navy text-cream/80">
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-cream">Anchorstone Realty</p>
          <p>&copy; {new Date().getFullYear()} Anchorstone Realty. All rights reserved.</p>
        </div>
        <p className="mt-4 text-xs text-cream/50">
          Portfolio project — listings and contact details shown here are for demonstration purposes.
        </p>
      </div>
    </footer>
  );
}

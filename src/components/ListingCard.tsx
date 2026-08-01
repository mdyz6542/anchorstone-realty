import Link from "next/link";
import Image from "next/image";
import type { Listing } from "@/lib/supabase";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/listings/${listing.id}`}
      className="group block overflow-hidden rounded-lg border border-navy/10 bg-white transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy/5">
        {listing.image_url ? (
          <Image
            src={listing.image_url}
            alt={listing.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-navy/30">
            No image
          </div>
        )}
        {listing.status !== "available" && (
          <span className="absolute left-3 top-3 rounded bg-navy px-2 py-1 text-xs font-medium uppercase tracking-wide text-cream">
            {listing.status}
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-lg font-semibold text-gold">
          {currency.format(listing.price)}
        </p>
        <h3 className="mt-1 font-semibold text-navy">{listing.title}</h3>
        <p className="text-sm text-muted">
          {listing.city}, {listing.state}
        </p>
        <p className="mt-2 text-sm text-navy/70">
          {listing.bedrooms} bd &middot; {listing.bathrooms} ba &middot;{" "}
          {listing.square_feet.toLocaleString()} sqft
        </p>
      </div>
    </Link>
  );
}

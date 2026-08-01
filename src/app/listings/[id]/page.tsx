import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { Listing } from "@/lib/supabase";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

async function getListing(id: string): Promise<Listing | null> {
  const { data } = await supabase.from("listings").select("*").eq("id", id).single();
  return data;
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const listing = await getListing(id);

  if (!listing) notFound();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Link href="/listings" className="text-sm font-medium text-gold hover:underline">
        &larr; Back to listings
      </Link>

      <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-lg bg-navy/5">
        {listing.image_url ? (
          <Image src={listing.image_url} alt={listing.title} fill className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-navy/30">No image</div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{listing.title}</h1>
          <p className="mt-1 text-muted">
            {listing.address}, {listing.city}, {listing.state}
          </p>
        </div>
        <p className="text-3xl font-semibold text-gold">{currency.format(listing.price)}</p>
      </div>

      <div className="mt-6 flex gap-8 border-y border-navy/10 py-4 text-sm">
        <span>
          <strong>{listing.bedrooms}</strong> bedrooms
        </span>
        <span>
          <strong>{listing.bathrooms}</strong> bathrooms
        </span>
        <span>
          <strong>{listing.square_feet.toLocaleString()}</strong> sqft
        </span>
        <span className="capitalize">
          Status: <strong>{listing.status}</strong>
        </span>
      </div>

      <p className="mt-8 whitespace-pre-line text-navy/80">{listing.description}</p>

      <div className="mt-10 rounded-lg bg-navy p-6 text-cream">
        <p className="font-semibold">Interested in this property?</p>
        <p className="mt-1 text-sm text-cream/70">
          Reach out and an Anchorstone Realty agent will get back to you.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-md bg-gold px-5 py-2 text-sm font-semibold text-navy hover:bg-gold/90"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}

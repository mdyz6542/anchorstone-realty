import { supabase } from "@/lib/supabase";
import ListingCard from "@/components/ListingCard";
import type { Listing } from "@/lib/supabase";

async function getListings(): Promise<Listing[]> {
  const { data } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false });
  return data ?? [];
}

export default async function ListingsPage() {
  const listings = await getListings();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-semibold">Listings</h1>
      <p className="mt-2 text-muted">Browse current properties available through Anchorstone Realty.</p>

      {listings.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-lg border border-dashed border-navy/20 p-10 text-center text-muted">
          No listings yet — check back soon.
        </p>
      )}
    </div>
  );
}

"use client";

import { use, useEffect, useState } from "react";
import { useAdminSession } from "@/lib/useAdminSession";
import { supabase } from "@/lib/supabase";
import type { Listing } from "@/lib/supabase";
import ListingForm from "@/components/admin/ListingForm";

export default function EditListingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const session = useAdminSession();
  const [listing, setListing] = useState<Listing | null | undefined>(undefined);

  useEffect(() => {
    if (!session) return;
    supabase
      .from("listings")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data }) => setListing(data));
  }, [session, id]);

  if (!session) return null;
  if (listing === undefined) {
    return <div className="px-6 py-16 text-center text-muted">Loading...</div>;
  }
  if (listing === null) {
    return <div className="px-6 py-16 text-center text-muted">Listing not found.</div>;
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-2xl font-semibold">Edit Listing</h1>
      <div className="mt-8">
        <ListingForm initial={listing} />
      </div>
    </div>
  );
}

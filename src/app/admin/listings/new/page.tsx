"use client";

import { useAdminSession } from "@/lib/useAdminSession";
import ListingForm from "@/components/admin/ListingForm";

export default function NewListingPage() {
  const session = useAdminSession();

  if (!session) return null;

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-2xl font-semibold">New Listing</h1>
      <div className="mt-8">
        <ListingForm />
      </div>
    </div>
  );
}

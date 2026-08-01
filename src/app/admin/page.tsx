"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAdminSession } from "@/lib/useAdminSession";
import { supabase } from "@/lib/supabase";
import type { Listing } from "@/lib/supabase";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function AdminDashboard() {
  const session = useAdminSession();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) return;
    loadListings();
  }, [session]);

  async function loadListings() {
    setLoading(true);
    const { data } = await supabase.from("listings").select("*").order("created_at", { ascending: false });
    setListings(data ?? []);
    setLoading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this listing? This cannot be undone.")) return;
    await supabase.from("listings").delete().eq("id", id);
    loadListings();
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
  }

  if (session === undefined) {
    return <div className="px-6 py-16 text-center text-muted">Loading...</div>;
  }

  if (!session) return null;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
          <p className="text-sm text-muted">Signed in as {session.user.email}</p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/messages"
            className="rounded-md border border-navy/20 px-4 py-2 text-sm font-medium hover:bg-navy/5"
          >
            Messages
          </Link>
          <Link
            href="/admin/listings/new"
            className="rounded-md bg-gold px-4 py-2 text-sm font-semibold text-navy hover:bg-gold/90"
          >
            + New Listing
          </Link>
          <button
            onClick={handleSignOut}
            className="rounded-md border border-navy/20 px-4 py-2 text-sm font-medium hover:bg-navy/5"
          >
            Sign Out
          </button>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto rounded-lg border border-navy/10 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-navy/10 bg-navy/5 text-navy/70">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  Loading...
                </td>
              </tr>
            ) : listings.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-muted">
                  No listings yet.
                </td>
              </tr>
            ) : (
              listings.map((listing) => (
                <tr key={listing.id} className="border-b border-navy/5 last:border-0">
                  <td className="px-4 py-3 font-medium">{listing.title}</td>
                  <td className="px-4 py-3">{currency.format(listing.price)}</td>
                  <td className="px-4 py-3">{listing.city}</td>
                  <td className="px-4 py-3 capitalize">{listing.status}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-3">
                      <Link
                        href={`/admin/listings/${listing.id}/edit`}
                        className="text-gold hover:underline"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(listing.id)}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

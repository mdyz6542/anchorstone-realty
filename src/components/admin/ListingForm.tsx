"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
import type { Listing } from "@/lib/supabase";

type Props = {
  initial?: Listing;
};

export default function ListingForm({ initial }: Props) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const payload = {
      title: String(formData.get("title")),
      description: String(formData.get("description")),
      price: Number(formData.get("price")),
      address: String(formData.get("address")),
      city: String(formData.get("city")),
      state: String(formData.get("state")),
      bedrooms: Number(formData.get("bedrooms")),
      bathrooms: Number(formData.get("bathrooms")),
      square_feet: Number(formData.get("square_feet")),
      image_url: String(formData.get("image_url") || "") || null,
      status: String(formData.get("status")),
    };

    const { error } = initial
      ? await supabase.from("listings").update(payload).eq("id", initial.id)
      : await supabase.from("listings").insert(payload);

    setSaving(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium text-navy">Title</label>
        <input
          name="title"
          required
          defaultValue={initial?.title}
          className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-navy">Description</label>
        <textarea
          name="description"
          rows={4}
          defaultValue={initial?.description}
          className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-navy">Price (USD)</label>
          <input
            name="price"
            type="number"
            min="0"
            required
            defaultValue={initial?.price}
            className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Status</label>
          <select
            name="status"
            defaultValue={initial?.status ?? "available"}
            className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
          >
            <option value="available">Available</option>
            <option value="pending">Pending</option>
            <option value="sold">Sold</option>
          </select>
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-navy">Address</label>
        <input
          name="address"
          required
          defaultValue={initial?.address}
          className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-navy">City</label>
          <input
            name="city"
            required
            defaultValue={initial?.city}
            className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-navy">State</label>
          <input
            name="state"
            required
            defaultValue={initial?.state}
            className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="text-sm font-medium text-navy">Bedrooms</label>
          <input
            name="bedrooms"
            type="number"
            min="0"
            defaultValue={initial?.bedrooms ?? 0}
            className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Bathrooms</label>
          <input
            name="bathrooms"
            type="number"
            min="0"
            step="0.5"
            defaultValue={initial?.bathrooms ?? 0}
            className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-navy">Sqft</label>
          <input
            name="square_feet"
            type="number"
            min="0"
            defaultValue={initial?.square_feet ?? 0}
            className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-navy">Image URL</label>
        <input
          name="image_url"
          type="url"
          placeholder="https://..."
          defaultValue={initial?.image_url ?? ""}
          className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
        />
        <p className="mt-1 text-xs text-muted">Paste a link to a hosted photo (e.g. Unsplash).</p>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={saving}
        className="rounded-md bg-gold px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-gold/90 disabled:opacity-60"
      >
        {saving ? "Saving..." : initial ? "Save Changes" : "Create Listing"}
      </button>
    </form>
  );
}

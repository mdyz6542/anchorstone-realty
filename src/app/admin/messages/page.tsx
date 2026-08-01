"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAdminSession } from "@/lib/useAdminSession";
import { supabase } from "@/lib/supabase";

type ContactMessage = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  message: string;
};

export default function AdminMessagesPage() {
  const session = useAdminSession();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session) return;
    load();
  }, [session]);

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });
    setMessages(data ?? []);
    setLoading(false);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this message?")) return;
    await supabase.from("contact_messages").delete().eq("id", id);
    load();
  }

  if (!session) return null;

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Contact Messages</h1>
        <Link href="/admin" className="text-sm font-medium text-gold hover:underline">
          &larr; Back to dashboard
        </Link>
      </div>

      <div className="mt-8 space-y-4">
        {loading ? (
          <p className="text-muted">Loading...</p>
        ) : messages.length === 0 ? (
          <p className="text-muted">No messages yet.</p>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="rounded-lg border border-navy/10 bg-white p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-semibold text-navy">{m.name}</p>
                  <p className="text-sm text-muted">{m.email}</p>
                </div>
                <button
                  onClick={() => handleDelete(m.id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
              <p className="mt-3 text-sm text-navy/80">{m.message}</p>
              <p className="mt-2 text-xs text-muted">
                {new Date(m.created_at).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

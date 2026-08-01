"use server";

import { supabase } from "@/lib/supabase";

export type ContactState = { status: "idle" | "success" | "error" };

export async function submitContactMessage(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { status: "error" };
  }

  const { error } = await supabase.from("contact_messages").insert({ name, email, message });

  if (error) {
    return { status: "error" };
  }

  return { status: "success" };
}

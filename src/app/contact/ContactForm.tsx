"use client";

import { useActionState } from "react";
import { submitContactMessage, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle" };

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContactMessage, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-lg border border-navy/10 bg-white p-8 text-center">
        <p className="font-semibold text-navy">Thanks for reaching out!</p>
        <p className="mt-2 text-sm text-muted">
          We&apos;ve received your message and an agent will be in touch soon.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="name" className="text-sm font-medium text-navy">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
        />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-navy">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
        />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-navy">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1 w-full rounded-md border border-navy/20 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
        />
      </div>
      {state.status === "error" && (
        <p className="text-sm text-red-600">Something went wrong — please try again.</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-gold px-6 py-3 text-sm font-semibold text-navy transition-colors hover:bg-gold/90 disabled:opacity-60"
      >
        {pending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

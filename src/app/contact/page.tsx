import ContactForm from "./ContactForm";

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold">Contact Us</h1>
      <p className="mt-2 text-muted">
        Have a question about a listing, or thinking of selling? Send us a message.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4 text-sm">
          <div>
            <p className="font-semibold text-navy">Email</p>
            <p className="text-muted">hello@anchorstonerealty.example</p>
          </div>
          <div>
            <p className="font-semibold text-navy">Phone</p>
            <p className="text-muted">(555) 010-2938</p>
          </div>
          <div>
            <p className="font-semibold text-navy">Office</p>
            <p className="text-muted">128 Harbor St, Suite 4, Rivertown</p>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}

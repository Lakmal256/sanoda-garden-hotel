import React, { useEffect, useState } from "react";
import { buildWhatsAppLink, hotelInfo } from "../data/hotel";
import { allPackages } from "../data/packages";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState("General Reservation Enquiry");
  const [preferredDate, setPreferredDate] = useState("");
  const [guests, setGuests] = useState("");
  const [message, setMessage] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get("package");
    if (pkg) {
      setEnquiryType(pkg);
    }
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter your name and contact number so our team can reach you.");
      return;
    }
    setError(null);

    const lines = [
      "Hello Sanado Garden Hotel,",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Enquiry: ${enquiryType}`,
      preferredDate ? `Preferred Date: ${preferredDate}` : null,
      guests ? `Estimated Guests: ${guests}` : null,
      message.trim() ? `Notes: ${message.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppLink(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="rounded-3xl bg-cream-50 p-7 sm:p-10 shadow-soft ring-1 ring-sand-200">
      <p className="eyebrow">Direct Enquiry</p>
      <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-900">
        Plan Your Stay or Celebration
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
        Fill in your details below to send an instant, pre-formatted WhatsApp
        enquiry directly to the Sanado Garden Hotel reservations team.
      </p>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
        {error && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="guest-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest-900"
            >
              Your Name *
            </label>
            <input
              id="guest-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Kasun Perera"
              className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-500/60 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
            />
          </div>

          <div>
            <label
              htmlFor="guest-phone"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest-900"
            >
              Phone / WhatsApp *
            </label>
            <input
              id="guest-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 077-1234567"
              className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-500/60 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest-900"
          >
            Facility or Package
          </label>
          <select
            id="enquiry-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
          >
            <option value="General Reservation Enquiry">
              General Reservation Enquiry
            </option>
            {allPackages.map((pkg) => (
              <option key={pkg.id} value={pkg.name}>
                {pkg.name} ({pkg.categoryLabel})
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="preferred-date"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest-900"
            >
              Preferred Date
            </label>
            <input
              id="preferred-date"
              type="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm text-charcoal-900 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
            />
          </div>

          <div>
            <label
              htmlFor="guest-count"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest-900"
            >
              Estimated Guests
            </label>
            <input
              id="guest-count"
              type="number"
              min="1"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder="e.g. 4"
              className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-500/60 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="guest-message"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-forest-900"
          >
            Additional Details
          </label>
          <textarea
            id="guest-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your room preference (AC / Non-AC), event type, or any questions..."
            className="w-full rounded-xl border border-sand-300 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-500/60 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-900/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button type="submit" className="btn-primary w-full sm:w-auto">
            Send Enquiry via WhatsApp
          </button>
          <a
            href={hotelInfo.phones[0].href}
            className="btn-outline-dark w-full sm:w-auto"
          >
            Call {hotelInfo.phones[0].display}
          </a>
        </div>

        {submittedUrl && (
          <div className="rounded-2xl border border-sage-200 bg-sage-50 p-4 text-sm text-forest-900">
            <p className="font-medium">
              Your WhatsApp enquiry is ready! If WhatsApp did not open automatically,{" "}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline hover:text-gold-600"
              >
                click here to open WhatsApp
              </a>
              .
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

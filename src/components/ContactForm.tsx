"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

type ProductOption = { slug: string; name: string };

const inputClass =
  "w-full rounded-md border border-grey-200 bg-white px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-grey-400 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 md:text-sm";

export default function ContactForm({ products = [] }: { products?: ProductOption[] }) {
  const searchParams = useSearchParams();
  const requested = searchParams.get("product") ?? "";
  const initialProduct = products.some((p) => p.slug === requested) ? requested : "";

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");
    setError(null);

    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Request failed");
      }
      form.reset();
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error && err.message !== "Request failed" ? err.message : null);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-xl border border-accent-green/30 bg-accent-green/5 p-8">
        <span className="font-heading text-xl font-bold text-ink">Thank you — your enquiry has been sent.</span>
        <p className="text-sm text-grey-600">We&apos;ll be in touch shortly.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 w-fit text-sm font-semibold text-accent-blue hover:text-accent-blue-dark"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" type="text" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" optional />
        {products.length > 0 && (
          <div className="flex flex-col gap-2">
            <label htmlFor="product" className="text-sm font-semibold text-ink">
              Product of interest <span className="font-normal text-grey-400">(optional)</span>
            </label>
            <select id="product" name="product" defaultValue={initialProduct} className={inputClass} key={initialProduct}>
              <option value="">General enquiry</option>
              {products.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-semibold text-ink">
          Message
        </label>
        <textarea id="message" name="message" required rows={6} maxLength={5000} className={inputClass} />
      </div>

      {/* Honeypot: hidden from people, often filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          {error ?? "Something went wrong sending your message. Please try again."}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-accent-blue px-8 text-sm font-semibold text-white transition-colors hover:bg-accent-blue-dark disabled:opacity-60 sm:w-fit"
      >
        {status === "submitting" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type,
  required,
  optional,
  autoComplete,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  optional?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-grey-400">(optional)</span>}
      </label>
      <input id={name} name={name} type={type} required={required} autoComplete={autoComplete} className={inputClass} />
    </div>
  );
}

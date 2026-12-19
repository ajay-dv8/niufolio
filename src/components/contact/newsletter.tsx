"use client";

import { useState } from "react";
// import { Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    // shortcut: no backend yet — wire this to an API/e-mail provider when it exists
    if (email.trim()) setJoined(true);
  };

  const input =
    "w-full rounded-md border border-white/15 bg-white/10 px-4 py-2 text-white placeholder:text-white/50 focus:border-white/40 focus:outline-none";

  return (
    <section className="w-full flex items-center justify-center">
      <div className="w-full">
        <h3 className="font-bold tracking-tight text-white md:text-xl mb-4 mt-8 md:mt-0">
         Subscribe To Our Newsletter
        </h3>

        {joined ? (
          <p
            role="status"
            className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-md border border-white/10 bg-white/5 px-6 py-4 text-white"
          >
            {/* <Check className="size-5 shrink-0 text-white/80" aria-hidden /> */}
            You&apos;re on the list — we&apos;ll be in touch.
          </p>
        ) : (
          <form
            onSubmit={submit}
            className="md:w-md flex flex-col gap-3"
          >
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={input}
            />
            <button
              type="submit"
              className="shrink-0 rounded-full border border-white/70 bg-green-50 px-8 py-2 font-semibold text-black transition-colors hover:bg-green-50/80"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

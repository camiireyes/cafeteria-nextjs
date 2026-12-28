"use client";

import { useState, type SyntheticEvent } from "react";

const fieldStyles =
  "mt-2 block w-full rounded-md border-2 border-mist/50 bg-leaf-soft px-4 py-3 text-mist";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  // El navegador valida los campos "required" y el email antes de llamar aquí.
  // Para enviar mensajes de verdad, conecta un servicio como Formspree.
  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="on-dark bg-leaf text-mist">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1fr_1.15fr] md:gap-14 md:py-24">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Planning something?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed">
            Tell us about your birthday, meeting or big bread order.
          </p>
        </div>

        <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)} className="space-y-5">
          <label className="block font-semibold">
            Name
            <input name="name" autoComplete="name" required className={fieldStyles} />
          </label>
          <label className="block font-semibold">
            Email
            <input name="email" type="email" autoComplete="email" required className={fieldStyles} />
          </label>
          <label className="block font-semibold">
            Message
            <textarea name="message" rows={4} required className={fieldStyles} />
          </label>
          <button
            type="submit"
            className="cursor-pointer rounded-md bg-marigold px-6 py-3.5 font-bold text-leaf transition-colors hover:bg-mist"
          >
            Send message
          </button>
          <p role="status" className="min-h-7 text-lg">
            {submitted && "The form works, but this is a demo, so your message was not sent."}
          </p>
        </form>
      </div>
    </section>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { supportEmail } from "@/lib/site";

/** Au moins un caractère autre qu’espace (équivaut au trim non vide). Message d’erreur : navigateur uniquement. */
const NON_EMPTY_TRIMMED = ".*\\S.*";

function setTextareaPattern(el: HTMLTextAreaElement | null) {
  if (el) el.setAttribute("pattern", NON_EMPTY_TRIMMED);
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const nameInput = form.elements.namedItem("name") as HTMLInputElement;
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;
    const messageInput = form.elements.namedItem("message") as HTMLTextAreaElement;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    const subject = encodeURIComponent(
      `[Chariow Paywall] Message de ${name}`,
    );
    const body = encodeURIComponent(
      `${message}\n\n${name}\n${email}`,
    );
    window.location.href = `mailto:${supportEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="ds-card p-6 sm:p-8">
      <h2 className="text-lg font-semibold text-zinc-950">Écrire au support</h2>
      <p className="mt-1 text-sm text-zinc-600">
        Décrivez votre question (installation, Pulse, licences…). Nous répondons
        selon disponibilité.
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-zinc-700"
          >
            Nom
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            pattern={NON_EMPTY_TRIMMED}
            autoComplete="name"
            className="ds-input"
            placeholder="Votre nom ou organisation"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-zinc-700"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="ds-input"
            placeholder="vous@exemple.com"
          />
        </div>
        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-zinc-700"
          >
            Message
          </label>
          <textarea
            ref={setTextareaPattern}
            id="contact-message"
            name="message"
            required
            rows={5}
            className="ds-input resize-y"
            placeholder="Votre question ou le contexte (version de WordPress, message d’erreur…)"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex min-h-[48px] w-full touch-manipulation items-center justify-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-brand-soft transition hover:bg-brand-muted sm:w-auto sm:min-h-0"
        >
          Ouvrir l’email
        </button>
        {submitted && (
          <p className="text-center text-sm text-zinc-600 sm:text-left">
            Si rien ne s’ouvre, écrivez à{" "}
            <a
              href={`mailto:${supportEmail}`}
              className="font-medium text-zinc-950 underline"
            >
              {supportEmail}
            </a>
            .
          </p>
        )}
      </div>
      <p className="mt-4 text-xs text-zinc-500">
        En envoyant, votre client mail s’ouvre avec le message prérempli. Aucune
        copie n’est stockée sur ce site.
      </p>
    </form>
  );
}

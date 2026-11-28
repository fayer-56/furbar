"use client";

import { Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import Footer from "../Footer";
import {
  FaqItem,
  FactCard,
  FbPage,
  PageHeader,
  Section,
  cardStyles,
  display,
  focusRing,
} from "../fb-ui";

/* -------------------------------------------------------------------------- */
/*  Contenu (seul endroit à modifier)                                         */
/* -------------------------------------------------------------------------- */
const CONTACT_EMAIL = "contact@exemple.fr"; // TODO : adresse de l'association

const content = {
  header: {
    eyebrow: "Contact",
    title: "Écris-nous, on te répond",
    highlight: "répond",
    description:
      "Une question, une idée de soirée ou un besoin d'accessibilité ? Envoie-nous un message, on revient vers toi rapidement.",
  },
  channels: [
    { icon: Mail, value: "Par e-mail", hint: "Réponse sous quelques jours" },
    {
      icon: MessageCircle,
      value: "Groupe de discussion",
      hint: "Accessible aux adhérents",
    },
    { icon: MapPin, value: "Lorient", hint: "Adresse envoyée aux inscrits" },
  ],
  subjects: [
    "Question générale",
    "Adhésion",
    "Accessibilité",
    "Proposer une idée de soirée",
    "Autre",
  ],
  faq: [
    {
      q: "Combien de temps pour une réponse ?",
      a: "On répond en général sous quelques jours. Pour une question urgente sur une soirée, précise la date dans ton message.",
    },
    {
      q: "Où trouver l'adresse du bar ?",
      a: "Elle est envoyée aux inscrits avant chaque soirée. Écris-nous si tu ne l'as pas reçue.",
    },
    {
      q: "Je veux proposer une animation, comment faire ?",
      a: "Choisis « Proposer une idée de soirée » dans le formulaire et décris ton idée, on en discute ensemble.",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/*  Styles de formulaire                                                      */
/* -------------------------------------------------------------------------- */
const field =
  "w-full rounded-[1.5rem] border-2 border-transparent bg-fb-chip px-5 py-3.5 font-semibold text-fb-on-card placeholder:text-fb-on-card-var/70 transition-colors focus:border-fb-tonal focus:outline-none";
const label = "mb-2 block px-2 text-sm font-bold";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  // Sans backend : ouvre le client mail avec le message pré-rempli.
  // Pour un vrai envoi, remplace par un fetch("/api/contact", ...).
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`[Site] ${d.get("subject")}`);
    const text = encodeURIComponent(
      `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`,
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${text}`;
    setSent(true);
  }

  return (
    <FbPage footer={<Footer />}>
      <PageHeader {...content.header} />

      <Section id="canaux">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.channels.map((c) => (
            <FactCard key={c.value} {...c} />
          ))}
        </ul>
      </Section>

      <Section
        id="formulaire"
        eyebrow="Formulaire"
        title="Envoie-nous un message"
      >
        <form
          onSubmit={onSubmit}
          className={`mx-auto max-w-3xl space-y-5 rounded-[2.5rem] p-8 md:p-10 ${cardStyles.light}`}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="name" className={label}>
                Nom ou pseudo
              </label>
              <input
                id="name"
                name="name"
                required
                autoComplete="name"
                className={field}
                placeholder="Ton nom"
              />
            </div>
            <div>
              <label htmlFor="email" className={label}>
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
                className={field}
                placeholder="toi@exemple.fr"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className={label}>
              Sujet
            </label>
            <select
              id="subject"
              name="subject"
              required
              defaultValue={content.subjects[0]}
              className={field}
            >
              {content.subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className={label}>
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              className={`${field} resize-y`}
              placeholder="Dis-nous tout…"
            />
          </div>

          <label className="flex items-start gap-3 px-2 text-sm font-semibold text-fb-on-card-var">
            <input
              type="checkbox"
              required
              className="mt-1 h-4 w-4 accent-[var(--fb-tonal)]"
            />
            J&apos;accepte que mes informations servent uniquement à répondre à
            ma demande.
          </label>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="submit"
              className={`inline-flex h-14 items-center gap-x-2 rounded-[2.5rem] bg-fb-tonal px-8 text-base font-bold text-fb-on-tonal transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 active:translate-y-0 active:scale-95 ${focusRing}`}
            >
              Envoyer <Send className="h-4 w-4" />
            </button>
            {sent && (
              <p
                role="status"
                className={`${display.className} text-lg text-fb-on-card`}
              >
                Ton client mail s&apos;ouvre, merci !
              </p>
            )}
          </div>
        </form>
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Avant de nous écrire" center narrow>
        <div className="flex flex-col gap-3">
          {content.faq.map((item) => (
            <FaqItem key={item.q} {...item} />
          ))}
        </div>
      </Section>
    </FbPage>
  );
}
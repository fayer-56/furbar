"use client";

import {
  ArrowRight,
  CalendarHeart,
  Handshake,
  HeartHandshake,
  PawPrint,
  ShieldCheck,
  Smile,
  Ticket,
  Users,
} from "lucide-react";

import Footer from "../Footer";
import {
  CtaCard,
  FactCard,
  FbButton,
  FbPage,
  FeatureCard,
  PageHeader,
  Section,
  StepCard,
  cardStyles,
  display,
} from "../fb-ui";

/* -------------------------------------------------------------------------- */
/*  Contenu (seul endroit à modifier)                                         */
/* -------------------------------------------------------------------------- */
const content = {
  header: {
    eyebrow: "À propos",
    title: "Une meute, un bar, une bonne ambiance",
    highlight: "meute",
    description:
      "On est une association qui réunit la communauté furry de Lorient et du Morbihan autour de soirées simples et bienveillantes.",
  },
  facts: [
    { icon: CalendarHeart, value: "1 soirée / mois", hint: "Un samedi dès 19h" },
    { icon: ShieldCheck, value: "18 ans et +", hint: "Soirées dans un bar" },
    { icon: Ticket, value: "10 € / an", hint: "Adhésion annuelle" },
    { icon: Users, value: "Tout le monde", hint: "Avec ou sans fursuit" },
  ],
  mission: {
    eyebrow: "Notre mission",
    title: "Se retrouver, sans pression",
    paragraphs: [
      "Le Fur Bar Lorient est né d'une envie simple : offrir un endroit où les furries de la région peuvent se rencontrer autour d'un verre, dans une ambiance détendue.", // TODO : adapter
      "On organise des soirées mensuelles, des jeux, des ateliers créatifs et des sorties en Bretagne. L'adhésion annuelle finance l'organisation et donne accès au groupe de discussion.",
    ],
  },
  values: [
    {
      icon: HeartHandshake,
      title: "Bienveillance",
      desc: "Chacun vient comme il est. Le respect et l'écoute passent avant tout le reste.",
    },
    {
      icon: Smile,
      title: "Convivialité",
      desc: "Des soirées sans prise de tête, pensées pour faire connaissance facilement.",
    },
    {
      icon: ShieldCheck,
      title: "Sécurité",
      desc: "Un cadre clair pour que tout le monde se sente à l'aise, avec une équipe à l'écoute.",
    },
    {
      icon: Handshake,
      title: "Ouverture",
      desc: "Nouveaux venus, curieux, habitués : il y a une place pour chacun dans la meute.",
    },
  ],
  timeline: [
    {
      title: "Les débuts",
      desc: "Quelques passionnés se retrouvent et lancent les premières soirées au bar.", // TODO : date et détails réels
    },
    {
      title: "La communauté grandit",
      desc: "Les soirées se structurent, le groupe de discussion se crée.", // TODO
    },
    {
      title: "Aujourd'hui",
      desc: "Une association qui propose soirées, ateliers et sorties toute l'année.", // TODO
    },
  ],
  team: [
    { name: "Prénom / pseudo", role: "Présidence" }, // TODO
    { name: "Prénom / pseudo", role: "Trésorerie" }, // TODO
    { name: "Prénom / pseudo", role: "Animation" }, // TODO
  ],
};

export default function AboutPage() {
  return (
    <FbPage footer={<Footer />} joinHref="#rejoindre">
      <PageHeader {...content.header} />

      <Section id="chiffres">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.facts.map((f) => (
            <FactCard key={f.value} {...f} />
          ))}
        </ul>
      </Section>

      <Section
        id="mission"
        eyebrow={content.mission.eyebrow}
        title={content.mission.title}
      >
        <div className={`rounded-[2.5rem] p-8 md:p-12 ${cardStyles.tonal}`}>
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed">
            {content.mission.paragraphs.map((p) => (
              <p key={p} className="opacity-90">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section id="valeurs" eyebrow="Nos valeurs" title="Ce qui nous guide">
        <ul className="grid gap-4 md:grid-cols-2">
          {content.values.map((v) => (
            <FeatureCard key={v.title} {...v} />
          ))}
        </ul>
      </Section>

      <Section id="histoire" eyebrow="Parcours" title="Notre histoire">
        <ol className="grid gap-4 lg:grid-cols-3">
          {content.timeline.map((s, i) => (
            <StepCard key={s.title} index={i + 1} {...s} />
          ))}
        </ol>
      </Section>

      <Section id="equipe" eyebrow="L'équipe" title="Les bénévoles">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {content.team.map((m, i) => (
            <li
              key={i}
              className={`flex items-center gap-5 rounded-[2.5rem] p-6 ${cardStyles.light}`}
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-fb-tonal text-fb-on-tonal">
                <PawPrint className="h-7 w-7" />
              </span>
              <div>
                <p className={`${display.className} text-xl`}>{m.name}</p>
                <p className="font-semibold text-fb-on-card-var">{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="rejoindre">
        <CtaCard
          title="Rejoins la meute"
          text="Viens à une soirée pour découvrir l'ambiance, puis adhère pour 10 € par an si tu te sens bien chez nous."
          actions={
            <>
              <FbButton href="#" variant="accentDark">
                Adhérer <ArrowRight />
              </FbButton>
              <FbButton href="/contact" variant="accentSoft">
                Nous contacter
              </FbButton>
            </>
          }
        />
      </Section>
    </FbPage>
  );
}
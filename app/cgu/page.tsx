"use client";

import Footer from "../Footer";
import { FbPage, LegalDocument, PageHeader, type LegalSection } from "../fb-ui";
import { legal } from "../legal-info";

const sections: LegalSection[] = [
  {
    title: "Objet",
    body: [
      `Les présentes conditions générales d'utilisation (CGU) encadrent l'accès et l'utilisation du site ${legal.siteName} (${legal.siteUrl}), édité par ${legal.association.name}.`,
      "En naviguant sur le site, tu acceptes ces conditions. Si tu ne les acceptes pas, merci de ne pas utiliser le site.",
    ],
  },
  {
    title: "Présentation du site",
    body: [
      "Le site présente l'association, ses soirées, ses activités et permet de la contacter ou de s'informer sur l'adhésion. Il est fourni à titre informatif.",
      "L'inscription à l'association et la participation aux soirées sont soumises à leurs propres règles, communiquées par l'association.",
    ],
  },
  {
    title: "Accès au site",
    body: [
      "Le site est accessible gratuitement à toute personne disposant d'un accès à internet. Les frais de connexion restent à la charge de l'utilisateur.",
      "L'association peut suspendre ou interrompre l'accès au site, notamment pour maintenance, sans préavis ni indemnité.",
    ],
  },
  {
    title: "Soirées et adhésion",
    body: [
      "Les soirées se déroulant dans un bar, elles sont réservées aux personnes majeures (18 ans et plus). L'association peut refuser l'accès à toute personne ne respectant pas cette condition.",
      "Les informations de date, d'horaire et de lieu affichées sur le site sont données à titre indicatif et peuvent être modifiées.",
    ],
  },
  {
    title: "Comportement de l'utilisateur",
    body: [
      "L'utilisateur s'engage à utiliser le site de manière loyale et respectueuse. Il est notamment interdit de :",
      [
        "perturber le fonctionnement du site ou tenter d'y accéder de façon frauduleuse",
        "envoyer par le formulaire de contact des messages injurieux, discriminatoires, illicites ou à caractère de spam",
        "usurper l'identité d'une autre personne",
        "collecter les données du site de manière automatisée sans autorisation",
      ],
    ],
  },
  {
    title: "Propriété intellectuelle",
    body: [
      "Les contenus du site (textes, logos, illustrations, graphismes) sont protégés. Toute reproduction ou réutilisation sans autorisation écrite de l'association ou des auteurs est interdite.",
    ],
  },
  {
    title: "Liens externes",
    body: [
      "Le site peut renvoyer vers des services tiers (formulaire d'adhésion, réseaux ou outils de discussion). L'association n'exerce aucun contrôle sur ces services et n'est pas responsable de leur contenu ni de leurs conditions d'utilisation.",
    ],
  },
  {
    title: "Responsabilité",
    body: [
      "L'association met tout en œuvre pour offrir un site fiable, mais ne garantit ni l'absence d'interruption ou d'erreur, ni l'exactitude permanente des informations publiées.",
      "Sa responsabilité ne saurait être engagée en cas de dommage résultant de l'utilisation du site, dans les limites autorisées par la loi.",
    ],
  },
  {
    title: "Données personnelles",
    body: [
      "Les données personnelles sont traitées conformément à la politique de confidentialité du site.",
    ],
  },
  {
    title: "Modification des CGU",
    body: [
      "L'association peut modifier les présentes CGU à tout moment. La version en vigueur est celle publiée sur le site, avec sa date de mise à jour.",
    ],
  },
  {
    title: "Droit applicable et contact",
    body: [
      "Les CGU sont soumises au droit français. Pour toute question, tu peux écrire à l'association à l'adresse : " +
        legal.association.email +
        ".",
    ],
  },
];

export default function CguPage() {
  return (
    <FbPage footer={<Footer />}>
      <PageHeader
        eyebrow="Informations légales"
        title="Conditions d'utilisation"
        highlight="utilisation"
        description="Les règles simples pour utiliser ce site."
      />
      <LegalDocument sections={sections} updated={legal.updated} />
    </FbPage>
  );
}
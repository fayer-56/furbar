"use client";

import Footer from "../Footer";
import { FbPage, LegalDocument, PageHeader, type LegalSection } from "../fb-ui";
import { legal } from "../legal-info";

const a = legal.association;

const sections: LegalSection[] = [
  {
    title: "Éditeur du site",
    body: [
      `Le site ${legal.siteName} (${legal.siteUrl}) est édité par :`,
      [
        `Dénomination : ${a.name}`,
        `Forme juridique : ${a.form}`,
        `Siège social : ${a.address}`,
        `Identification : ${a.registration}`,
        `Contact : ${a.email}`,
        `Directeur de la publication : ${a.publicationDirector}`,
      ],
    ],
  },
  {
    title: "Hébergement",
    body: [
      "Le site est hébergé par :",
      [
        `Société : ${legal.host.name}`,
        `Adresse : ${legal.host.address}`,
        `Contact : ${legal.host.contact}`,
      ],
    ],
  },
  {
    title: "Propriété intellectuelle",
    body: [
      "Les textes, logos, illustrations, graphismes et éléments du site sont la propriété de l'association ou de leurs auteurs, et sont protégés par le droit d'auteur.",
      "Toute reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite préalable est interdite, sauf exceptions prévues par la loi.",
    ],
  },
  {
    title: "Responsabilité",
    body: [
      "L'association s'efforce de fournir des informations exactes et à jour, mais ne peut garantir l'absence d'erreurs ou d'omissions. Les dates, horaires et lieux des soirées peuvent évoluer.",
      "Le site peut contenir des liens vers des sites tiers. L'association n'est pas responsable de leur contenu ni de leurs pratiques.",
    ],
  },
  {
    title: "Données personnelles",
    body: [
      "Le traitement des données personnelles est détaillé dans la politique de confidentialité du site.",
    ],
  },
  {
    title: "Droit applicable",
    body: [
      "Les présentes mentions légales sont soumises au droit français. En cas de litige, et à défaut de résolution amiable, les tribunaux français sont compétents.",
    ],
  },
];

export default function MentionsLegalesPage() {
  return (
    <FbPage footer={<Footer />}>
      <PageHeader
        eyebrow="Informations légales"
        title="Mentions légales"
        highlight="légales"
        description="Qui édite ce site, qui l'héberge et dans quel cadre."
      />
      <LegalDocument sections={sections} updated={legal.updated} />
    </FbPage>
  );
}
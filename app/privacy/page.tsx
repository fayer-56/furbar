"use client";

import Footer from "../Footer";
import { FbPage, LegalDocument, PageHeader, type LegalSection } from "../fb-ui";
import { legal } from "../legal-info";

const a = legal.association;

const sections: LegalSection[] = [
  {
    title: "Responsable du traitement",
    body: [
      `Le responsable du traitement des données personnelles collectées sur ${legal.siteName} est ${a.name} (${a.form}), dont le siège est situé ${a.address}.`,
      `Contact pour toute question relative aux données : ${a.email}.`,
    ],
  },
  {
    title: "Données collectées et finalités",
    body: [
      "Nous collectons uniquement les données nécessaires aux usages suivants :",
      [
        "Formulaire de contact : nom ou pseudo, adresse e-mail et contenu du message, pour te répondre. Base légale : ton consentement.",
        `Adhésion : les informations demandées dans le formulaire d'adhésion (hébergé via ${legal.membershipProvider}), pour gérer ta cotisation et ton accès au groupe de discussion. Base légale : exécution de l'adhésion et obligations de l'association.`,
        "Données techniques (adresse IP, type de navigateur, pages consultées) : générées par l'hébergeur pour assurer la sécurité et le bon fonctionnement du site. Base légale : intérêt légitime.",
        "Préférence de thème (clair, sombre, système) : enregistrée dans ton navigateur pour retenir ton choix. Elle n'est pas transmise à l'association.",
      ],
      "Nous ne vendons pas tes données et ne les utilisons pas pour de la publicité ou du profilage.",
    ],
  },
  {
    title: "Destinataires",
    body: [
      "Tes données sont accessibles uniquement aux membres du bureau ou bénévoles qui en ont besoin, et à nos prestataires techniques (hébergeur, outil de formulaire, messagerie) dans la limite de leurs missions.",
    ],
  },
  {
    title: "Durées de conservation",
    body: [
      [
        "Messages du formulaire de contact : conservés le temps de traiter ta demande, puis supprimés au plus tard dans un délai de [À COMPLÉTER : ex. 12 mois].",
        "Données d'adhésion : conservées pendant la durée de l'adhésion, puis [À COMPLÉTER : ex. 3 ans] pour la gestion de l'association, sauf obligation légale plus longue.",
        "Données techniques : selon la politique de l'hébergeur, généralement quelques mois.",
      ],
    ],
  },
  {
    title: "Cookies et stockage local",
    body: [
      "Le site n'utilise pas de cookies publicitaires ni de traceurs de mesure d'audience. Seul un stockage local dans ton navigateur retient ton choix de thème, ce qui ne nécessite pas de consentement.",
      "Si un outil de mesure d'audience ou un service tiers est ajouté plus tard, cette page sera mise à jour et ton consentement demandé si la loi l'exige.",
    ],
  },
  {
    title: "Transferts hors Union européenne",
    body: [
      "Selon l'hébergeur et les outils utilisés, certaines données peuvent être traitées hors de l'Union européenne. Le cas échéant, ces transferts sont encadrés par des garanties appropriées (par exemple des clauses contractuelles types). [À COMPLÉTER selon tes prestataires]",
    ],
  },
  {
    title: "Tes droits",
    body: [
      "Conformément au RGPD et à la loi Informatique et Libertés, tu disposes des droits suivants :",
      [
        "accès à tes données",
        "rectification des données inexactes",
        "effacement de tes données",
        "limitation du traitement",
        "opposition au traitement",
        "portabilité de tes données",
        "retrait de ton consentement à tout moment",
      ],
      `Pour exercer tes droits, écris-nous à ${a.email}. Nous pouvons te demander un justificatif d'identité en cas de doute. Tu peux aussi introduire une réclamation auprès de la CNIL (cnil.fr).`,
    ],
  },
  {
    title: "Sécurité",
    body: [
      "Nous prenons des mesures raisonnables pour protéger tes données (accès limité, services reconnus, connexion sécurisée HTTPS). Aucun système n'étant infaillible, nous t'informerions en cas de violation de données, conformément à la loi.",
    ],
  },
  {
    title: "Public concerné",
    body: [
      "Le site et les soirées s'adressent aux personnes majeures. Nous ne collectons pas sciemment de données concernant des mineurs.",
    ],
  },
  {
    title: "Modification de la politique",
    body: [
      "Cette politique peut évoluer. La version en vigueur est celle publiée sur cette page, avec sa date de mise à jour.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <FbPage footer={<Footer />}>
      <PageHeader
        eyebrow="Informations légales"
        title="Politique de confidentialité"
        highlight="confidentialité"
        description="Quelles données on collecte, pourquoi, et comment exercer tes droits."
      />
      <LegalDocument sections={sections} updated={legal.updated} />
    </FbPage>
  );
}

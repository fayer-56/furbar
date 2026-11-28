"use client";

import { Beer } from "lucide-react";

import Footer from "../Footer";
import { FbPage, FeatureCard, PageHeader, Section } from "../fb-ui";

/*
 * Page vierge : un en-tête compact + une section d'exemple.
 * Pour aller plus loin, importe depuis "../fb-ui" :
 *   Hero + HeroBubble (page d'accueil), FactCard, StepCard, CtaCard,
 *   FaqItem, EventRow, DateBadge, FbButton, cardStyles, btnStyles.
 */
export default function BlankPage() {
  return (
    <FbPage footer={<Footer />}>
      <PageHeader
        eyebrow="Titre de la page"
        title="Un titre avec un mot clé"
        highlight="mot clé"
        description="Une phrase d'introduction courte et claire."
      />

      <Section id="contenu" eyebrow="Section" title="Titre de section">
        <ul className="grid gap-4 md:grid-cols-2">
          <FeatureCard icon={Beer} title="Titre" desc="Description." />
        </ul>
      </Section>
    </FbPage>
  );
}
"use client";

/**
 * Kit UI Fur Bar Lorient : tout ce qui est réutilisable est ici.
 * Les couleurs viennent du thème (bg-fb-*, text-fb-on-*), voir fur-bar-theme.css.
 */

import {
  ArrowRight,
  ChevronDown,
  Menu,
  Moon,
  PawPrint,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { Bagel_Fat_One, Nunito } from "next/font/google";
import Link from "next/link";
import { useTheme } from "next-themes";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StaticDataWebsite } from "@/data/main";

/* ------------------------------ Typo ------------------------------ */
export const display = Bagel_Fat_One({ subsets: ["latin"], weight: "400" });
export const body = Nunito({ subsets: ["latin"] });

/* ------------------------------ Styles ------------------------------ */
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fb-on-bg";

const btnBase = `inline-flex h-14 items-center justify-center gap-x-2 rounded-[2.5rem] px-8 text-base font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 active:translate-y-0 active:scale-95 ${focusRing}`;

export const btnStyles = {
  primary: `${btnBase} bg-fb-primary text-fb-on-primary hover:brightness-105`,
  tonal: `${btnBase} bg-fb-tonal text-fb-on-tonal hover:brightness-125`,
  soft: `${btnBase} bg-fb-on-tonal/10 text-fb-on-tonal hover:bg-fb-on-tonal/20 hover:shadow-none`,
  accentDark: `${btnBase} bg-fb-on-accent text-fb-accent hover:brightness-125`,
  accentSoft: `${btnBase} bg-fb-on-accent/10 text-fb-on-accent hover:bg-fb-on-accent/20 hover:shadow-none`,
};

export const cardStyles = {
  tonal: "bg-fb-tonal text-fb-on-tonal",
  light: "bg-fb-card text-fb-on-card",
  accent: "bg-fb-accent text-fb-on-accent",
};

const iconBtn =
  "rounded-[2.5rem] text-fb-on-tonal hover:bg-fb-on-tonal/10 hover:text-fb-on-tonal dark:hover:bg-fb-on-tonal/10 aria-expanded:bg-fb-on-tonal/10 aria-expanded:text-fb-on-tonal";
const menuContent = `${body.className} min-w-44 rounded-[1.5rem] border-0 bg-fb-card p-2 text-fb-on-card shadow-xl`;
const menuItem =
  "rounded-[2.5rem] px-4 py-2.5 font-semibold focus:bg-fb-chip focus:text-fb-on-card data-highlighted:bg-fb-chip data-highlighted:text-fb-on-card";

/* ------------------------------ Boutons ------------------------------ */
export function FbButton({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: keyof typeof btnStyles;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={btnStyles[variant]}>
      {children}
    </Link>
  );
}

/* ------------------------------ Layout ------------------------------ */
/** Enveloppe de page : fond, lien d'évitement, header, main, footer. */
export function FbPage({
  children,
  footer,
  joinHref = "#rejoindre",
}: {
  children: ReactNode;
  footer?: ReactNode;
  joinHref?: string;
}) {
  return (
    <div
      className={`${body.className} min-h-screen bg-fb-bg text-fb-on-bg transition-colors`}
    >
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-[2.5rem] focus:bg-fb-primary focus:px-4 focus:py-2 focus:text-fb-on-primary"
      >
        Aller au contenu
      </a>
      <SiteHeader joinHref={joinHref} />
      <main id="contenu">{children}</main>
      {footer}
    </div>
  );
}

/** Section standard : largeur max, ancre, titre optionnel. */
export function Section({
  id,
  eyebrow,
  title,
  center = false,
  narrow = false,
  children,
}: {
  id: string;
  eyebrow?: string;
  title?: string;
  center?: boolean;
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id}-title` : undefined}
      className={`mx-auto ${narrow ? "max-w-4xl" : "max-w-7xl"} scroll-mt-24 px-8 pb-24`}
    >
      {title && eyebrow && (
        <SectionTitle
          id={`${id}-title`}
          eyebrow={eyebrow}
          title={title}
          center={center}
        />
      )}
      <div className={title ? "mt-10" : ""}>{children}</div>
    </section>
  );
}

export function SectionTitle({
  id,
  eyebrow,
  title,
  center = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  center?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-3 ${center ? "items-center text-center" : "items-start"}`}
    >
      <span className="rounded-[2.5rem] bg-fb-tonal px-4 py-1.5 text-sm font-bold text-fb-on-tonal">
        {eyebrow}
      </span>
      <h2 id={id} className={`${display.className} text-4xl md:text-5xl`}>
        {title}
      </h2>
    </div>
  );
}

/* ------------------------------ Hero ------------------------------ */
export function WaveBottom() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 block h-12 w-full text-fb-bg md:h-16"
    >
      <path
        fill="currentColor"
        d="M0 80V40C120 10 240 10 360 36S600 70 720 44 960 4 1080 20s240 36 360 8V80Z"
      />
    </svg>
  );
}

/** En-tête compact pour les pages intérieures : eyebrow, titre, description. */
export function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  children?: ReactNode; // actions optionnelles
}) {
  const [before, after] = highlight ? title.split(highlight) : [title, ""];
  return (
    <section className="relative isolate -mt-20 overflow-hidden bg-fb-hero pt-32 text-fb-on-hero">
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-10 -z-10 h-full w-[calc(100%+5rem)]"
        viewBox="0 0 1200 400"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <filter
            id="fb-blur-page"
            filterUnits="userSpaceOnUse"
            x="-200"
            y="-200"
            width="1600"
            height="800"
          >
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <g
          filter="url(#fb-blur-page)"
          className="stroke-fb-ribbon"
          strokeWidth="60"
          strokeLinecap="round"
          opacity="0.9"
        >
          <path d="M-80 80 C 200 0, 400 200, 640 120 S 1000 20, 1320 140" />
          <path d="M-80 330 C 260 260, 520 400, 820 320 S 1160 260, 1320 340" />
        </g>
      </svg>

      <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-8 pb-20">
        {eyebrow && (
          <span className="rounded-[2.5rem] bg-fb-tonal px-4 py-2 text-sm font-bold text-fb-on-tonal">
            {eyebrow}
          </span>
        )}
        <h1
          className={`${display.className} max-w-3xl text-4xl leading-[1.05] md:text-5xl lg:text-6xl`}
        >
          {before}
          {highlight && (
            <span className="inline-block -rotate-2 rounded-[2.5rem] bg-fb-bubble px-4 py-1 text-fb-on-bubble">
              {highlight}
            </span>
          )}
          {after}
        </h1>
        {description && (
          <p className="max-w-2xl text-xl font-bold leading-relaxed">
            {description}
          </p>
        )}
        {children && <div className="flex flex-wrap gap-3 pt-2">{children}</div>}
      </div>
      <WaveBottom />
    </section>
  );
}

/** Hero : eyebrow, titre avec mot surligné, description, actions, visuel à droite. */
export function Hero({
  eyebrow,
  eyebrowIcon,
  title,
  highlight,
  description,
  actions,
  aside,
}: {
  eyebrow: string;
  eyebrowIcon?: ReactNode;
  title: string;
  highlight: string;
  description: string;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  const [before, after] = title.split(highlight);
  return (
    <section className="relative isolate -mt-20 overflow-hidden bg-fb-hero pt-36 text-fb-on-hero">
      <svg
        aria-hidden
        className="fb-drift pointer-events-none absolute inset-y-0 -left-10 -z-10 h-full w-[calc(100%+5rem)]"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <filter
            id="fb-blur-hero"
            filterUnits="userSpaceOnUse"
            x="-200"
            y="-200"
            width="1600"
            height="1100"
          >
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <g
          filter="url(#fb-blur-hero)"
          className="stroke-fb-ribbon"
          strokeWidth="70"
          strokeLinecap="round"
          opacity="0.9"
        >
          <path d="M-80 120 C 150 20, 260 280, 470 190 S 760 -30, 920 120 S 1160 320, 1320 190" />
          <path d="M-80 580 C 200 470, 390 660, 630 560 S 980 450, 1320 610" />
          <path d="M980 -40 C 900 120, 1010 260, 1150 330" />
        </g>
      </svg>

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-8 pb-24 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-x-2 rounded-[2.5rem] bg-fb-tonal px-4 py-2 text-sm font-bold text-fb-on-tonal">
            {eyebrowIcon}
            {eyebrow}
          </span>
          <h1
            className={`${display.className} text-5xl leading-[1.03] md:text-6xl lg:text-7xl`}
          >
            {before}
            <span className="inline-block -rotate-2 rounded-[2.5rem] bg-fb-bubble px-5 py-1 text-fb-on-bubble">
              {highlight}
            </span>
            {after}
          </h1>
          <p className="max-w-xl text-xl font-bold leading-relaxed">
            {description}
          </p>
          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </div>
        {aside}
      </div>
      <WaveBottom />
    </section>
  );
}

/** Grande bulle qui "morphe" + badges flottants (slot `aside` du Hero). */
export function HeroBubble({
  children,
  icon: Icon = PawPrint,
}: {
  children?: ReactNode;
  icon?: LucideIcon;
}) {
  return (
    <div className="relative mx-auto h-[22rem] w-full max-w-md md:h-[26rem]">
      <div className="fb-morph absolute left-1/2 top-1/2 flex h-72 w-72 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-fb-bubble shadow-lg md:h-80 md:w-80">
        <Icon className="h-32 w-32 text-fb-on-bubble md:h-36 md:w-36" />
      </div>
      {children}
    </div>
  );
}

/* ------------------------------ Cartes ------------------------------ */
export function IconBadge({
  icon: Icon,
  size = "md",
}: {
  icon: LucideIcon;
  size?: "md" | "lg";
}) {
  const box = size === "lg" ? "h-14 w-14" : "h-12 w-12";
  const ico = size === "lg" ? "h-7 w-7" : "h-6 w-6";
  return (
    <span
      className={`flex ${box} shrink-0 items-center justify-center rounded-[2.5rem] bg-fb-accent text-fb-on-accent`}
    >
      <Icon className={ico} />
    </span>
  );
}

/** Petite carte d'info : icône, valeur, indice. */
export function FactCard({
  icon,
  value,
  hint,
}: {
  icon: LucideIcon;
  value: string;
  hint: string;
}) {
  return (
    <li
      className={`flex flex-col gap-4 rounded-[2.5rem] p-7 ${cardStyles.light}`}
    >
      <IconBadge icon={icon} />
      <div>
        <p className={`${display.className} text-2xl leading-tight`}>{value}</p>
        <p className="mt-1 font-semibold text-fb-on-card-var">{hint}</p>
      </div>
    </li>
  );
}

/** Carte icône + titre + texte (activités, services...). */
export function FeatureCard({
  icon,
  title,
  desc,
  tone = "tonal",
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  tone?: "tonal" | "light";
}) {
  return (
    <li
      className={`flex items-start gap-5 rounded-[2.5rem] p-8 ${cardStyles[tone]}`}
    >
      <IconBadge icon={icon} size="lg" />
      <div>
        <h3 className={`${display.className} text-2xl`}>{title}</h3>
        <p className="mt-2 leading-relaxed opacity-90">{desc}</p>
      </div>
    </li>
  );
}

/** Étape numérotée (utiliser dans un <ol>). */
export function StepCard({
  index,
  title,
  desc,
}: {
  index: number;
  title: string;
  desc: string;
}) {
  return (
    <li
      className={`flex items-center gap-5 rounded-[2.5rem] p-6 md:p-8 ${cardStyles.light}`}
    >
      <span
        className={`${display.className} flex h-16 w-16 shrink-0 items-center justify-center rounded-[2.5rem] bg-fb-tonal text-3xl text-fb-on-tonal`}
      >
        {index}
      </span>
      <div>
        <h3 className={`${display.className} text-2xl`}>{title}</h3>
        <p className="mt-1 font-semibold text-fb-on-card-var">{desc}</p>
      </div>
    </li>
  );
}

/** Bloc d'appel à l'action sur fond accent. */
export function CtaCard({
  id,
  title,
  text,
  actions,
}: {
  id?: string;
  title: string;
  text: string;
  actions: ReactNode;
}) {
  return (
    <div
      className={`flex flex-col justify-between gap-8 rounded-[2.5rem] p-8 md:p-12 ${cardStyles.accent}`}
    >
      <div className="space-y-4">
        <h2 id={id} className={`${display.className} text-4xl md:text-5xl`}>
          {title}
        </h2>
        <p className="text-lg font-semibold leading-relaxed">{text}</p>
      </div>
      <div className="flex flex-wrap gap-3">{actions}</div>
    </div>
  );
}

/** Pastille de date (jour + mois). */
export function DateBadge({
  day,
  month,
  className = "",
}: {
  day: string;
  month: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center bg-fb-tonal text-fb-on-tonal ${className}`}
    >
      <span className={`${display.className} text-2xl leading-none`}>
        {day}
      </span>
      <span className="text-[0.65rem] font-bold tracking-wider">{month}</span>
    </div>
  );
}

export type EventItem = {
  day: string;
  month: string;
  weekday: string;
  title: string;
  time: string;
  place: string;
  desc: string;
  href?: string;
};

/** Ligne d'événement : cliquable seulement si `href` est renseigné. */
export function EventRow({ event }: { event: EventItem }) {
  const inner = (
    <>
      <DateBadge
        day={event.day}
        month={event.month}
        className="h-16 w-16 shrink-0 rounded-[1.25rem]"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-lg font-bold">{event.title}</p>
        <p className="truncate text-sm font-semibold text-fb-on-card-var">
          {event.weekday} · {event.time}
        </p>
      </div>
    </>
  );
  if (event.href) {
    return (
      <Link
        href={event.href}
        className={`group flex items-center gap-4 rounded-[2rem] p-3 transition-all duration-300 hover:rounded-[1.25rem] hover:bg-fb-chip ${focusRing}`}
      >
        {inner}
      </Link>
    );
  }
  return <div className="flex items-center gap-4 rounded-[2rem] p-3">{inner}</div>;
}

/** Question/réponse dépliable (utiliser dans un conteneur flex-col gap-3). */
export function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details
      className={`group rounded-[2rem] transition-all duration-300 open:rounded-[2.5rem] ${cardStyles.light}`}
    >
      <summary
        className={`flex cursor-pointer list-none items-center justify-between gap-4 rounded-[inherit] p-6 text-lg font-bold [&::-webkit-details-marker]:hidden ${focusRing}`}
      >
        {q}
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2.5rem] bg-fb-chip transition-transform duration-300 group-open:rotate-180">
          <ChevronDown className="h-5 w-5" />
        </span>
      </summary>
      <p className="px-6 pb-6 font-semibold leading-relaxed text-fb-on-card-var">
        {a}
      </p>
    </details>
  );
}

/* ------------------------------ Documents légaux ------------------------------ */
/** Un paragraphe = string, une liste à puces = string[]. */
export type LegalSection = {
  title: string;
  body: (string | string[])[];
};

/** Corps d'une page légale : sommaire cliquable + sections numérotées. */
export function LegalDocument({
  sections,
  updated,
}: {
  sections: LegalSection[];
  updated: string;
}) {
  const slug = (i: number) => `section-${i + 1}`;
  return (
    <Section id="document" narrow>
      <p className="mb-6 px-2 text-sm font-bold text-fb-on-bg/80">
        Dernière mise à jour : {updated}
      </p>

      <nav
        aria-label="Sommaire"
        className={`mb-6 rounded-[2.5rem] p-6 md:p-8 ${cardStyles.tonal}`}
      >
        <p className={`${display.className} mb-3 text-2xl`}>Sommaire</p>
        <ol className="grid gap-1 sm:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.title}>
              <a
                href={`#${slug(i)}`}
                className={`inline-block rounded-full px-3 py-1.5 font-semibold transition-colors hover:bg-white/10 ${focusRing}`}
              >
                {i + 1}. {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={`space-y-10 rounded-[2.5rem] p-8 md:p-12 ${cardStyles.light}`}>
        {sections.map((s, i) => (
          <section key={s.title} id={slug(i)} className="scroll-mt-28">
            <h2 className={`${display.className} mb-4 text-2xl md:text-3xl`}>
              {i + 1}. {s.title}
            </h2>
            <div className="space-y-4 font-semibold leading-relaxed text-fb-on-card-var">
              {s.body.map((b, j) =>
                Array.isArray(b) ? (
                  <ul key={j} className="list-disc space-y-1.5 pl-6">
                    {b.map((li) => (
                      <li key={li}>{li}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={j}>{b}</p>
                ),
              )}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ Header ------------------------------ */
export function SiteHeader({ joinHref }: { joinHref: string }) {
  const data = StaticDataWebsite;
  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-7xl px-4">
      <div className="flex items-center justify-between rounded-full bg-fb-tonal/80 py-2 pl-6 pr-2 text-fb-on-tonal shadow-lg shadow-black/20 backdrop-blur-xl">
        <Link
          href="/"
          className={`${display.className} flex items-center gap-x-2 text-xl ${focusRing}`}
        >
          {data.website.name}
        </Link>

        <nav className="hidden md:block" aria-label="Navigation principale">
          <ul className="flex gap-x-1">
            {data.header.nav.map((item, i) => (
              <li key={i}>
                <Link
                  className={`group flex items-center gap-x-2 rounded-full px-4 py-2 font-semibold transition-all duration-300 hover:bg-white/10 ${focusRing}`}
                  href={item.href}
                >
                  <PawPrint className="-ml-2 h-4 w-0 opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-4 group-hover:opacity-100" />
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-x-1">
          <ModeToggle />
          <Link
            href={joinHref}
            className={`hidden h-12 items-center gap-x-2 rounded-full bg-fb-accent px-6 font-bold text-fb-on-accent transition-all duration-300 hover:brightness-105 active:scale-95 sm:inline-flex ${focusRing}`}
          >
            Rejoindre <ArrowRight className="h-4 w-4" />
          </Link>
          <MobileMenu joinHref={joinHref} />
        </div>
      </div>
    </header>
  );
}

export function MobileMenu({ joinHref }: { joinHref: string }) {
  const data = StaticDataWebsite;
  return (
    <div className="md:hidden">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" size="icon-lg" className={iconBtn}>
              <Menu className="h-[1.2rem] w-[1.2rem]" />
              <span className="sr-only">Ouvrir le menu</span>
            </Button>
          }
        >
          Menu
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className={menuContent}>
          {data.header.nav.map((item, i) => (
            <DropdownMenuItem
              key={i}
              className={menuItem}
              render={<Link href={item.href} />}
            >
              {item.title}
            </DropdownMenuItem>
          ))}
          <DropdownMenuItem
            className={menuItem}
            render={<Link href={joinHref} />}
          >
            Rejoindre
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

export function ModeToggle() {
  const { setTheme } = useTheme();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="icon-lg" className={iconBtn}>
            <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
            <span className="sr-only">Changer le thème</span>
          </Button>
        }
      >
        Open
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={menuContent}>
        <DropdownMenuItem className={menuItem} onClick={() => setTheme("light")}>
          Clair
        </DropdownMenuItem>
        <DropdownMenuItem className={menuItem} onClick={() => setTheme("dark")}>
          Sombre
        </DropdownMenuItem>
        <DropdownMenuItem className={menuItem} onClick={() => setTheme("system")}>
          Système
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
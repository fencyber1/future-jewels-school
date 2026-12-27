import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Cpu,
  Glasses,
  HeartHandshake,
  Keyboard,
  Lightbulb,
  MapPin,
  MessageCircle,
  Phone,
  Sprout,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm, Eyebrow, Highlight, Section } from "@/components/school-shared";
import {
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_NAME,
  SITE_TAGLINE,
  WHATSAPP_URL,
  seoPage,
} from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: ({ match }) =>
    seoPage({
      title: "Future Jewels School | Early Childhood & Basic School, Kwabenya",
      description:
        "Future Jewels School: a Christian-based early childhood & basic school in Franco Estates, Kwabenya, Accra. Oxford International meets Ghana. Our future is bright.",
      path: "/",
      origin: match.context.origin,
    }),
  component: Index,
});

function HeroGem({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 480" fill="none" aria-hidden="true" className={className}>
      <g className="gem-turn">
        <path
          d="M240 8 472 240 240 472 8 240Z"
          stroke="var(--color-action)"
          strokeOpacity="0.4"
          strokeWidth="2"
          strokeDasharray="3 12"
        />
      </g>
      <path d="M240 24 456 240 240 456 24 240Z" stroke="var(--color-action)" strokeWidth="10" />
      <path
        d="M240 112 368 240 240 368 112 240Z"
        stroke="var(--color-paper)"
        strokeOpacity="0.45"
        strokeWidth="3"
      />
      <path d="M240 196 284 240 240 284 196 240Z" fill="var(--color-action)" />
      <path
        d="M240 24V112M240 368V456M24 240H112M368 240H456"
        stroke="var(--color-paper)"
        strokeOpacity="0.2"
        strokeWidth="2"
      />
    </svg>
  );
}

const quickContacts = [
  {
    icon: Phone,
    label: "Call us",
    value: PHONE_DISPLAY,
    href: PHONE_HREF,
    external: false,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with admissions",
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: MapPin,
    label: "Visit",
    value: "Franco Estates, Kwabenya",
    href: MAPS_URL,
    external: true,
  },
] as const;

const pillars = [
  {
    icon: HeartHandshake,
    title: "Faith and character",
    text: "Christian values, moral instruction and character education shape how our children think, speak and treat others.",
  },
  {
    icon: BookOpen,
    title: "Oxford International meets Ghana",
    text: "We pair Oxford International curriculum elements with Ghanaian content — history, creative arts, and religious and moral education.",
  },
  {
    icon: Lightbulb,
    title: "Learning by doing",
    text: "Child-centred, activity-based and project-based learning helps each child grow physically, cognitively, morally and socially.",
  },
  {
    icon: Cpu,
    title: "Future-ready from the start",
    text: "Computing assessments, keyboarding, coding and robotics, VR exposure trips and school gardening bring learning to life.",
  },
] as const;

const futures = [
  {
    icon: Keyboard,
    title: "Computing & keyboarding",
    text: "Regular computer assessments and keyboarding build confident, practical digital skills from an early age.",
  },
  {
    icon: Bot,
    title: "Coding & robotics",
    text: "Children explore programming and robotics through hands-on projects that make problem-solving fun.",
  },
  {
    icon: Glasses,
    title: "VR exposure trips",
    text: "Virtual reality trips take learners beyond the classroom, bringing lessons and new places to life.",
  },
  {
    icon: Sprout,
    title: "School gardening",
    text: "Caring for our school garden teaches patience, responsibility and a love for the world around us.",
  },
] as const;

function Index() {
  return (
    <main>
      <section className="relative overflow-hidden bg-ink text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_38%,rgba(233,117,42,0.24),transparent_58%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-[22rem] rotate-45 border border-paper/10 lg:hidden"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-6 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24 lg:pt-24">
          <div>
            <Eyebrow onDark className="rise-in">
              Christian-based early childhood &amp; basic school in Kwabenya, Accra
            </Eyebrow>
            <h1 className="rise-in-late mt-6 text-balance font-serif text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.025em] sm:text-6xl lg:text-7xl">
              <span className="block">
                Every <Highlight>child is a jewel.</Highlight>
              </span>
              <span className="block">Every future is bright.</span>
            </h1>
            <p className="rise-in-late mt-6 max-w-xl text-base leading-relaxed text-paper/70 sm:text-lg">
              {SITE_NAME} is a Christian-based early childhood and basic school in Franco Estates,
              off the ACP–Kwabenya Road. {SITE_TAGLINE}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="brand" className="h-12 px-6 text-base">
                <Link to="/contact">
                  Contact Admissions <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild variant="onDark" className="h-12 px-6 text-base">
                <Link to="/programs">Explore programs</Link>
              </Button>
            </div>

            <div className="mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
              {quickContacts.map(({ icon: Icon, label, value, href, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group block h-full rounded-xl"
                >
                  <Card className="h-full border-paper/10 bg-paper/[0.04] text-paper shadow-none transition-colors group-hover:border-action/40 group-hover:bg-paper/[0.07]">
                    <CardHeader className="flex-row items-center gap-3 space-y-0 p-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-action/15 text-action">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <CardDescription className="text-xs text-paper/60">{label}</CardDescription>
                        <CardTitle className="mt-1 text-sm font-semibold leading-snug text-paper transition-colors group-hover:text-action">
                          {value}
                        </CardTitle>
                      </div>
                    </CardHeader>
                  </Card>
                </a>
              ))}
            </div>
          </div>

          <div aria-hidden="true" className="relative hidden lg:block">
            <HeroGem className="gem-glow ml-auto w-full max-w-[30rem]" />
          </div>
        </div>
      </section>

      <Section
        eyebrow="Why Future Jewels"
        title="A school where every child is known, challenged and cared for."
        highlight="every child"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }) => (
            <Card
              key={title}
              className="facet h-full rounded-none border-ink/10 bg-card transition-colors hover:border-action/40"
            >
              <CardHeader className="space-y-4">
                <span className="grid size-11 place-items-center rounded-lg bg-tint text-trust">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <CardTitle className="font-serif text-xl font-semibold leading-snug tracking-normal text-ink">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-ink-soft">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <section className="bg-tint py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center">
          <div>
            <Eyebrow>Our motto</Eyebrow>
            <p className="mt-5 text-balance font-serif text-4xl font-semibold italic leading-[1.08] tracking-[-0.02em] text-ink sm:text-6xl">
              “Our future is <Highlight>bright.</Highlight>”
            </p>
          </div>
          <Card className="border-action/20 bg-surface shadow-sm">
            <CardContent className="flex flex-col gap-4 p-6 pt-6 leading-relaxed text-ink-soft sm:p-8">
              <p>
                Our motto is a promise to every family who joins us. It is also why we call our
                learners jewels — each one valuable, each one unique, each one with extraordinary
                potential waiting to shine.
              </p>
              <p>
                From the first days of early childhood through basic school, we work to give
                children strong academics, a firm moral compass and the confidence to use their
                gifts for others.
              </p>
              <div className="grid gap-2.5 pt-2 sm:grid-cols-2">
                {[
                  "Christ-centred values",
                  "Total child development",
                  "Inclusiveness & belonging",
                  "Community & service",
                ].map((value) => (
                  <Badge
                    key={value}
                    variant="soft"
                    className="w-full justify-start gap-2 whitespace-normal rounded-lg px-3 py-2 text-left text-sm font-semibold leading-snug"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-block size-1.5 shrink-0 rotate-45 bg-current"
                    />
                    {value}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Section
        soft
        eyebrow="Learning for a changing world"
        title="Beyond books: skills that make learning come alive."
        highlight="learning come alive."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {futures.map(({ icon: Icon, title, text }) => (
            <Card
              key={title}
              className="h-full border-ink/10 bg-surface shadow-sm transition-shadow hover:shadow-lg"
            >
              <CardHeader className="space-y-4">
                <span className="grid size-11 place-items-center rounded-lg bg-tint text-trust">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <CardTitle className="font-serif text-xl font-semibold leading-snug tracking-normal text-ink">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-ink-soft">{text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8">
          <Button asChild variant="link" className="h-auto px-0 text-base text-trust">
            <Link to="/programs">
              See our full programs <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </Section>

      <Section
        dark
        eyebrow="Admissions"
        title="Ready to picture your child at Future Jewels School?"
        highlight="your child"
      >
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="max-w-lg leading-relaxed text-paper/70">
              Tell us a little about your child and what you would like to know. Message us on
              WhatsApp or send an email, and we will help you confirm class availability, current
              fees and the next step.
            </p>
            <ul className="mt-7 flex flex-col gap-3 text-sm text-paper/80">
              {[
                "Ask about class availability and placement",
                "Arrange a visit to our Franco Estates campus",
                "Confirm requirements and the current fee schedule",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block size-2 shrink-0 rotate-45 bg-action"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild variant="onDark" className="h-11 px-5">
                <a href={PHONE_HREF}>
                  <Phone data-icon="inline-start" /> Call {PHONE_DISPLAY}
                </a>
              </Button>
              <Button asChild variant="link" className="h-11 px-2 text-action hover:text-paper">
                <Link to="/admissions">
                  How admissions works <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          </div>
          <ContactForm compact />
        </div>
      </Section>
    </main>
  );
}

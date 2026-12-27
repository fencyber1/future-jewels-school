import { createFileRoute } from "@tanstack/react-router";
import { Info, Mail, MessageCircle, Phone } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { ContactForm, PageHero, Section } from "@/components/school-shared";
import {
  JsonLd,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_EMAIL,
  WHATSAPP_URL,
  faqItems,
  faqSchema,
  seoPage,
} from "@/lib/seo";

export const Route = createFileRoute("/admissions")({
  head: ({ match }) =>
    seoPage({
      title: "Admissions | Future Jewels School, Kwabenya, Accra",
      description: `Admissions at Future Jewels School, Kwabenya. Call or WhatsApp ${PHONE_DISPLAY} or email ${SITE_EMAIL} about class availability, fees and visits.`,
      path: "/admissions",
      origin: match.context.origin,
    }),
  component: Admissions,
});

const steps = [
  {
    title: "Reach out",
    text: "Call, WhatsApp or email us. Tell us your child's age or current class, and what you would like to know.",
  },
  {
    title: "Visit the school",
    text: "We will arrange a convenient time for you to see our Franco Estates campus, meet our team and ask your questions in person.",
  },
  {
    title: "Confirm class & fees",
    text: "We confirm which classes currently have space, the requirements for your child and the current fee schedule.",
  },
  {
    title: "Enrol & begin",
    text: "When you are ready, we guide you through the enrolment steps and help your child settle in for a bright start.",
  },
] as const;

function Admissions() {
  return (
    <main>
      <PageHero
        eyebrow="Admissions"
        title="Joining Future Jewels School."
        highlight="Future Jewels School."
        intro="We keep admissions simple and personal. Reach out, arrange a visit, and we will guide you through every step — from class availability to fees and what your child needs to start."
      />

      <Section
        eyebrow="How to join"
        title="Four straightforward steps."
        highlight="straightforward steps."
      >
        <ol className="relative grid gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[0.92rem] hidden h-px bg-gradient-to-r from-action/60 via-paper/15 to-paper/5 lg:block"
          />
          {steps.map((step, index) => (
            <li key={step.title} className="relative lg:pt-0">
              <div className="relative flex items-center gap-4">
                <span className="relative z-10 grid size-8 place-items-center border border-action/40 bg-night">
                  <span
                    aria-hidden="true"
                    className="inline-block size-2 rotate-45 bg-action shadow-[0_0_16px_var(--action)]"
                  />
                </span>
                <span className="font-serif text-5xl font-semibold italic leading-none tracking-[-0.03em] text-paper/45 lg:text-6xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-5 border-t border-paper/10 pt-5">
                <h3 className="font-serif text-xl font-semibold leading-snug tracking-[-0.01em] text-paper sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <Alert className="facet relative mt-12 max-w-3xl overflow-hidden rounded-none border-action/30 bg-tint p-6 sm:p-8">
          <Info aria-hidden="true" className="text-gold" />
          <AlertTitle className="font-serif text-2xl font-semibold tracking-[-0.01em] text-paper">
            Good to know
          </AlertTitle>
          <AlertDescription className="mt-3 leading-relaxed text-paper/70">
            <p>
              Class availability, placement and fees are confirmed directly by the school, so you
              always have current information before you apply. Call or WhatsApp {PHONE_DISPLAY} to
              begin.
            </p>
          </AlertDescription>
        </Alert>
      </Section>

      <Section
        soft
        eyebrow="Frequently asked questions"
        title="Your questions, answered."
        highlight="answered."
      >
        <JsonLd data={faqSchema} />
        <div className="glass-panel max-w-4xl overflow-hidden rounded-none">
          <Accordion type="single" collapsible defaultValue={faqItems[0].q}>
            {faqItems.map(({ q, a }, index) => (
              <AccordionItem
                key={q}
                value={q}
                className="border-paper/10 px-5 last:border-b-0 sm:px-8"
              >
                <AccordionTrigger className="group gap-5 py-5 text-left font-serif text-lg font-semibold leading-snug tracking-[-0.005em] text-paper transition-colors hover:text-gold hover:no-underline sm:py-6 sm:text-xl [&>svg]:text-gold/80">
                  <span className="flex items-baseline gap-4">
                    <span
                      aria-hidden="true"
                      className="hidden font-serif text-sm italic text-paper/60 sm:inline"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6 pl-0 pr-2 text-sm leading-relaxed text-paper/70 sm:pl-9 sm:text-[0.95rem]">
                  {a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <Section
        dark
        eyebrow="Talk to admissions"
        title="Tell us about your child."
        highlight="your child."
      >
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <p className="max-w-lg text-base leading-relaxed text-paper/70 sm:text-[1.05rem]">
              The quickest way to get answers about class availability, fees or a visit is to
              message or call us directly. You can also use the form and your message will open in
              WhatsApp or your email app, ready to send.
            </p>
            <div className="mt-8 flex flex-col gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10">
              <a
                href={PHONE_HREF}
                className="group flex items-center gap-4 bg-night/70 px-5 py-4 text-paper backdrop-blur transition-colors hover:bg-surface"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65">
                    Call
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold transition-colors group-hover:text-gold">
                    {PHONE_DISPLAY}
                  </span>
                </span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 bg-night/70 px-5 py-4 text-paper backdrop-blur transition-colors hover:bg-surface"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                  <MessageCircle className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65">
                    WhatsApp
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold transition-colors group-hover:text-gold">
                    Message admissions
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="group flex items-center gap-4 bg-night/70 px-5 py-4 text-paper backdrop-blur transition-colors hover:bg-surface"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                  <Mail className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65">
                    Email
                  </span>
                  <span className="mt-0.5 block break-all text-sm font-semibold transition-colors group-hover:text-gold">
                    {SITE_EMAIL}
                  </span>
                </span>
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}

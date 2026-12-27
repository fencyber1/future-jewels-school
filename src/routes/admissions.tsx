import { createFileRoute } from "@tanstack/react-router";
import { Info, Mail, MessageCircle, Phone } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="h-full">
              <Card className="facet h-full rounded-none border-ink/10 bg-card">
                <CardHeader className="space-y-4">
                  <Badge
                    variant="brand"
                    className="w-fit rounded-full px-3 py-1 font-serif text-sm font-semibold italic"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Badge>
                  <CardTitle className="font-serif text-xl font-semibold leading-snug tracking-normal text-ink">
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-ink-soft">{step.text}</p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ol>
        <Alert className="mt-8 max-w-3xl border-action/30 bg-tint">
          <Info aria-hidden="true" />
          <AlertTitle className="font-serif text-lg font-semibold tracking-normal text-ink">
            Good to know
          </AlertTitle>
          <AlertDescription className="mt-1 leading-relaxed text-ink-soft">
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
        <Card className="max-w-3xl border-ink/10 bg-card shadow-sm">
          <CardContent className="p-2 sm:p-3">
            <Accordion type="single" collapsible defaultValue={faqItems[0].q}>
              {faqItems.map(({ q, a }) => (
                <AccordionItem key={q} value={q} className="border-ink/10 last:border-b-0">
                  <AccordionTrigger className="gap-4 px-3 py-4 text-left font-serif text-lg font-semibold leading-snug text-ink hover:no-underline sm:px-4">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pb-5 pt-0 text-sm leading-relaxed text-ink-soft sm:px-4">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </Section>

      <Section
        dark
        eyebrow="Talk to admissions"
        title="Tell us about your child."
        highlight="your child."
      >
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="max-w-lg leading-relaxed text-paper/70">
              The quickest way to get answers about class availability, fees or a visit is to
              message or call us directly. You can also use the form and your message will open in
              WhatsApp or your email app, ready to send.
            </p>
            <div className="mt-7 flex flex-col gap-3 text-sm">
              <a
                href={PHONE_HREF}
                className="flex items-center gap-3 text-paper transition-colors hover:text-action"
              >
                <Phone className="size-4 shrink-0 text-action" aria-hidden="true" /> {PHONE_DISPLAY}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-paper transition-colors hover:text-action"
              >
                <MessageCircle className="size-4 shrink-0 text-action" aria-hidden="true" />{" "}
                WhatsApp us
              </a>
              <a
                href={`mailto:${SITE_EMAIL}`}
                className="flex items-center gap-3 break-all text-paper transition-colors hover:text-action"
              >
                <Mail className="size-4 shrink-0 text-action" aria-hidden="true" /> {SITE_EMAIL}
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}

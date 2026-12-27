import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ContactForm, PageHero, Section } from "@/components/school-shared";
import {
  ADDRESS_LONG,
  ADDRESS_SHORT,
  MAPS_URL,
  MAP_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_EMAIL,
  SITE_NAME,
  VISIT_NOTE,
  WHATSAPP_URL,
  seoPage,
} from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: ({ match }) =>
    seoPage({
      title: "Contact Us | Future Jewels School, Kwabenya, Accra",
      description: `Contact Future Jewels School, Franco Estates, Kwabenya — call or WhatsApp ${PHONE_DISPLAY}, email ${SITE_EMAIL}, or get directions.`,
      path: "/contact",
      origin: match.context.origin,
    }),
  component: Contact,
});

const cards = [
  {
    icon: Phone,
    title: "Call",
    value: PHONE_DISPLAY,
    note: "Tap to call from your phone",
    href: PHONE_HREF,
    external: false,
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    value: "Chat with admissions",
    note: "Opens WhatsApp with a ready message",
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: Mail,
    title: "Email",
    value: SITE_EMAIL,
    note: "We reply as soon as we can",
    href: `mailto:${SITE_EMAIL}`,
    external: false,
  },
  {
    icon: MapPin,
    title: "Visit",
    value: ADDRESS_SHORT,
    note: "By appointment — see the map below",
    href: MAPS_URL,
    external: true,
  },
] as const;

function Contact() {
  return (
    <main>
      <PageHero
        eyebrow="Contact us"
        title="We would love to hear from you."
        highlight="hear from you."
        intro="Call, message or email us — and come and see the school in Franco Estates, Kwabenya."
      />

      <Section
        eyebrow="Reach admissions"
        title="The quickest ways to reach us."
        highlight="reach us."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, value, note, href, external }) => (
            <a
              key={title}
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="group block h-full rounded-none"
            >
              <Card className="facet h-full rounded-none border-ink/10 bg-card shadow-none transition-colors group-hover:border-action/50">
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-lg bg-tint text-trust">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="size-5 text-ink/30 transition-colors group-hover:text-trust"
                      aria-hidden="true"
                    />
                  </div>
                  <CardTitle className="font-serif text-xl font-semibold leading-snug tracking-normal text-ink">
                    {title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="break-words text-sm font-semibold text-ink">{value}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{note}</p>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </Section>

      <Section
        soft
        eyebrow="Find us"
        title="Franco Estates, off the ACP–Kwabenya Road."
        highlight="Franco Estates"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <Card className="border-ink/10 bg-card shadow-sm">
            <CardHeader className="space-y-3">
              <span className="grid size-11 place-items-center rounded-lg bg-tint text-trust">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <CardTitle className="font-serif text-2xl font-semibold tracking-normal text-ink">
                {SITE_NAME}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed text-ink-soft">
                {ADDRESS_LONG}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <Separator />
              <p className="text-sm font-semibold text-ink">Near the ACP roofing tiles junction</p>
              <p className="text-sm leading-relaxed text-ink-soft">{VISIT_NOTE}</p>
            </CardContent>
            <CardFooter className="flex flex-wrap gap-3">
              <Button
                asChild
                variant="brand"
                className="h-auto min-h-10 whitespace-normal px-4 py-2"
              >
                <a href={MAPS_URL} target="_blank" rel="noreferrer">
                  Get directions on Google Maps <ArrowUpRight data-icon="inline-end" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-auto min-h-10 whitespace-normal px-4 py-2"
              >
                <a href={PHONE_HREF}>
                  <Phone data-icon="inline-start" /> Call {PHONE_DISPLAY}
                </a>
              </Button>
            </CardFooter>
          </Card>
          <Card className="facet overflow-hidden rounded-none border-ink/10 bg-card shadow-none">
            <iframe
              title="Map showing Future Jewels School, Franco Estates, Kwabenya, Accra"
              src={MAP_EMBED_URL}
              width="100%"
              height="400"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[400px] w-full border-0"
            />
          </Card>
        </div>
      </Section>

      <Section dark eyebrow="Send an enquiry" title="How can we help?" highlight="we help?">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="max-w-lg leading-relaxed text-paper/70">
              Ask about class availability, programmes, fees or visiting the school. Fill in the
              form and choose WhatsApp or email — your message opens in the app ready for you to
              send.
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
              <p className="flex items-start gap-3 text-paper/75">
                <MapPin className="mt-0.5 size-4 shrink-0 text-action" aria-hidden="true" />{" "}
                {ADDRESS_SHORT}
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}

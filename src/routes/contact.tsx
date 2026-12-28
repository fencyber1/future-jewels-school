import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PhotoPlate } from "@/components/photo-plate";
import { ContactForm, PageHero, Section } from "@/components/school-shared";
import { campusBuilding } from "@/lib/school-photos";
import {
  ADDRESS_LONG,
  ADDRESS_SHORT,
  MAPS_URL,
  MAP_EMBED_URL,
  PHONE_ALT_DISPLAY,
  PHONE_ALT_HREF,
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
      description: `Contact Future Jewels School, Franco Estates, Kwabenya — call ${PHONE_DISPLAY} or ${PHONE_ALT_DISPLAY}, WhatsApp us, email ${SITE_EMAIL}, or get directions.`,
      path: "/contact",
      origin: match.context.origin,
    }),
  component: Contact,
});

const cards = [
  {
    icon: Phone,
    title: "Call",
    note: "Tap a number to call from your phone",
    links: [
      { value: PHONE_DISPLAY, href: PHONE_HREF, external: false },
      { value: PHONE_ALT_DISPLAY, href: PHONE_ALT_HREF, external: false },
    ],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    note: "Opens WhatsApp with a ready message",
    links: [{ value: "Chat with admissions", href: WHATSAPP_URL, external: true }],
  },
  {
    icon: Mail,
    title: "Email",
    note: "We reply as soon as we can",
    links: [{ value: SITE_EMAIL, href: `mailto:${SITE_EMAIL}`, external: false }],
  },
  {
    icon: MapPin,
    title: "Visit",
    note: "By appointment — see the map below",
    links: [{ value: ADDRESS_SHORT, href: MAPS_URL, external: true }],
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
          {cards.map(({ icon: Icon, title, note, links }, index) => (
            <article
              key={title}
              className="glass-panel facet group relative flex h-full flex-col overflow-hidden rounded-none p-6 transition-colors duration-300 hover:border-gold/40 focus-within:border-gold/40 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px w-0 bg-gradient-to-r from-action to-gold transition-all duration-500 group-hover:w-full"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-serif text-2xl italic leading-none text-paper/45">
                    0{index + 1}
                  </span>
                  <ArrowUpRight
                    className="size-5 text-paper/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold leading-snug tracking-[-0.01em] text-paper">
                {title}
              </h3>
              <div className="mt-2 flex flex-col gap-1">
                {links.map(({ value, href, external }) => (
                  <a
                    key={href}
                    href={href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className={`block w-fit break-words text-sm font-semibold leading-relaxed text-paper/85 transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      links.length === 1 ? "after:absolute after:inset-0" : "py-0.5"
                    }`}
                  >
                    {value}
                  </a>
                ))}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-paper/65">{note}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        soft
        eyebrow="Find us"
        title="Franco Estates, off the ACP–Kwabenya Road."
        highlight="Franco Estates"
      >
        <div className="grid items-stretch gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <article className="facet relative flex flex-col overflow-hidden rounded-none border border-paper/10 bg-night-2 p-7 sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-14 size-40 rotate-45 border border-paper/[0.07]"
            />
            <div className="relative">
              <span className="grid size-11 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-2xl font-semibold tracking-[-0.015em] text-paper">
                {SITE_NAME}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/65">{ADDRESS_LONG}</p>
            </div>
            <div className="relative mt-6 flex flex-1 flex-col gap-3 border-t border-paper/10 pt-5">
              <p className="text-sm font-semibold text-paper">
                Near the ACP roofing tiles junction
              </p>
              <p className="text-sm leading-relaxed text-paper/70">{VISIT_NOTE}</p>
            </div>
            <div className="relative mt-7 flex flex-wrap gap-3">
              <Button
                asChild
                variant="brand"
                className="h-auto min-h-11 whitespace-normal px-5 py-2.5"
              >
                <a href={MAPS_URL} target="_blank" rel="noreferrer">
                  Get directions on Google Maps <ArrowUpRight data-icon="inline-end" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-auto min-h-11 whitespace-normal px-5 py-2.5"
              >
                <a href={PHONE_HREF}>
                  <Phone data-icon="inline-start" /> Call {PHONE_DISPLAY}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-auto min-h-11 whitespace-normal px-5 py-2.5"
              >
                <a href={PHONE_ALT_HREF}>{PHONE_ALT_DISPLAY}</a>
              </Button>
            </div>
          </article>

          <div className="flex min-w-0 flex-col gap-4">
            <PhotoPlate
              photo={campusBuilding}
              aspect="aspect-[16/7]"
              sizes="(min-width: 1024px) 56vw, 100vw"
            />
            <div className="facet relative flex-1 overflow-hidden rounded-none border border-paper/10 bg-surface p-1.5 shadow-2xl shadow-black/10">
              <iframe
                title="Map showing Future Jewels School, Franco Estates, Kwabenya, Accra"
                src={MAP_EMBED_URL}
                width="100%"
                height="400"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-full min-h-[20rem] w-full border-0 grayscale-[0.1]"
              />
            </div>
          </div>
        </div>
      </Section>

      <Section dark eyebrow="Send an enquiry" title="How can we help?" highlight="we help?">
        <div className="grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <div>
            <p className="max-w-lg text-base leading-relaxed text-paper/70 sm:text-[1.05rem]">
              Ask about class availability, programmes, fees or visiting the school. Fill in the
              form and choose WhatsApp or email — your message opens in the app ready for you to
              send.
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
                href={PHONE_ALT_HREF}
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
                    {PHONE_ALT_DISPLAY}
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
              <div className="flex items-start gap-4 bg-night/70 px-5 py-4 text-paper backdrop-blur">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                  <MapPin className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/65">
                    Visit
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold leading-relaxed">
                    {ADDRESS_SHORT}
                  </span>
                </span>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}

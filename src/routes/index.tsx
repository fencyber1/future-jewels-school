import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  HeartHandshake,
  Lightbulb,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { PhotoPlate } from "@/components/photo-plate";
import { VideoCard } from "@/components/video-card";
import { BrightWord, ContactForm, Eyebrow, Highlight, Section } from "@/components/school-shared";
import { homePhotoStory } from "@/lib/school-photos";
import { campusTourVideo } from "@/lib/school-videos";
import {
  EXTRA_ENRICHMENT,
  SCHOOL_GOAL,
  SCHOOL_PROGRAMS,
  SCHOOL_VALUES,
} from "@/lib/school-profile";
import {
  FOUNDED_YEAR,
  MAPS_URL,
  PHONE_ALT_DISPLAY,
  PHONE_ALT_HREF,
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
        "Future Jewels School: a Christian-based early childhood & basic school in Franco Estates, Kwabenya, Accra. NaCCA and Oxford International curriculum. Our future is bright.",
      path: "/",
      origin: match.context.origin,
    }),
  component: Index,
});

const quickContacts = [
  {
    icon: Phone,
    label: "Call us",
    links: [
      { value: PHONE_DISPLAY, href: PHONE_HREF, external: false },
      { value: PHONE_ALT_DISPLAY, href: PHONE_ALT_HREF, external: false },
    ],
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    links: [{ value: "Chat with admissions", href: WHATSAPP_URL, external: true }],
  },
  {
    icon: MapPin,
    label: "Visit",
    links: [{ value: "Franco Estates, Kwabenya", href: MAPS_URL, external: true }],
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
    title: "NaCCA and Oxford International",
    text: "Our curriculum follows Ghana's NaCCA national curriculum alongside Oxford International materials — history, creative arts, and religious and moral education included.",
  },
  {
    icon: Lightbulb,
    title: "Learning by doing",
    text: "Child-centred, activity-based and project-based learning helps each child grow physically, cognitively, morally and socially.",
  },
  {
    icon: Cpu,
    title: "Future-ready from the start",
    text: "Our eight programs — from swimming and coding to public speaking and drama — sit alongside computing, keyboarding and VR exposure trips that bring learning to life.",
  },
] as const;

function Index() {
  return (
    <main>
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <div
          aria-hidden="true"
          className="blueprint pointer-events-none absolute inset-0 opacity-70"
        />
        <div
          aria-hidden="true"
          className="soft-pulse pointer-events-none absolute -right-32 top-[-8rem] size-[36rem] rounded-full bg-[radial-gradient(circle,rgba(242,106,27,0.32),transparent_64%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-56 left-[6%] size-[32rem] rounded-full bg-[radial-gradient(circle,rgba(125,182,232,0.16),transparent_65%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-[22rem] rotate-45 border border-paper/10 lg:hidden"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10 lg:pb-28 lg:pt-24">
          <div>
            <h1 className="rise-in-late text-balance font-serif text-[2.8rem] font-semibold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-[4.55rem] xl:text-[5rem]">
              <span className="block">
                Every <Highlight>child is a jewel.</Highlight>
              </span>{" "}
              <span className="block text-paper/95">Every future is</span>{" "}
              <span className="block">
                <BrightWord />
              </span>
            </h1>
            <p className="rise-in-late mt-7 max-w-xl text-base leading-relaxed text-paper/70 sm:text-lg">
              {SITE_NAME} is a Christian-based early childhood and basic school in Franco Estates,
              off the ACP–Kwabenya Road. {SITE_TAGLINE}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="brand" className="h-12 px-6 text-base">
                <Link to="/contact">
                  Contact Admissions <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
              <Button asChild variant="onDark" className="h-12 px-6 text-base">
                <Link to="/programs">Explore programs</Link>
              </Button>
            </div>

            <div className="mt-12 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-3">
              {quickContacts.map(({ icon: Icon, label, links }) => (
                <div
                  key={label}
                  className="group relative flex min-h-[5.25rem] items-center gap-3.5 bg-night/65 px-4 py-4 backdrop-blur transition-colors hover:bg-surface/90"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                    <Icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-paper/65">
                      {label}
                    </span>
                    <span className="mt-1 flex flex-col gap-0.5">
                      {links.map(({ value, href, external }) => (
                        <a
                          key={href}
                          href={href}
                          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                          className={`block w-fit text-sm font-semibold leading-snug text-paper transition-colors hover:text-gold ${
                            links.length === 1 ? "after:absolute after:inset-0" : "py-0.5"
                          }`}
                        >
                          {value}
                        </a>
                      ))}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative mx-auto flex max-w-[32rem] items-center justify-center py-6">
              <div
                aria-hidden="true"
                className="soft-pulse pointer-events-none absolute inset-x-8 inset-y-2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(242,106,27,0.24),rgba(125,182,232,0.12)_50%,transparent_70%)] opacity-80 blur-3xl"
              />
              <figure className="hero-portrait relative w-full">
                <img
                  src="/images/school-reading-together.jpg"
                  alt=""
                  aria-hidden="true"
                  width={1080}
                  height={777}
                  decoding="async"
                  className="hero-portrait-halo absolute inset-0 size-full"
                />
                <img
                  src="/images/school-reading-together.jpg"
                  alt="Four Future Jewels School pupils in uniform reading books together in the school corridor"
                  width={1080}
                  height={777}
                  decoding="async"
                  className="hero-portrait-photo relative block h-auto w-full"
                />
              </figure>
              <div className="glass-panel absolute left-0 top-1 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                Est. {FOUNDED_YEAR}
              </div>
              <div className="glass-panel absolute bottom-1 right-0 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-paper/75">
                Franco Estates · Kwabenya
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Why Future Jewels"
        title="A school where every child is known, challenged and cared for."
        highlight="every child"
      >
        <div className="grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              className="group relative flex h-full flex-col bg-night-2/95 p-6 transition-colors duration-300 hover:bg-surface/80 sm:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-serif text-3xl italic leading-none text-paper/45">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-xl font-semibold leading-snug tracking-[-0.01em] text-paper">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/70">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="relative isolate overflow-hidden border-t border-paper/[0.06] bg-night-2 py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/2 size-[34rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,106,27,0.18),transparent_65%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-[22rem] rotate-45 border border-paper/[0.07]"
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <Eyebrow>Our motto</Eyebrow>
            <p className="mt-6 text-balance font-serif text-[2.25rem] font-semibold italic leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.4rem]">
              “Future Jewels — our future is <Highlight>bright.</Highlight>”
            </p>
            <div aria-hidden="true" className="gold-rule mt-8 h-px w-28" />
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-paper/70 sm:text-base">
              Our motto is a promise to every family who joins us. It is also why we call our
              learners jewels — each one valuable, each one unique, each one with extraordinary
              potential waiting to shine.
            </p>
          </div>
          <div className="glass-panel rounded-2xl p-7 sm:p-9">
            <div className="flex flex-col gap-4 leading-relaxed text-paper/75">
              <p>
                From the first days of early childhood through basic school, we work to give
                children strong academics, a firm moral compass and the confidence to use their
                gifts for others.
              </p>
            </div>
            <div className="mt-6 border-l-2 border-action pl-4">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">
                Our goal
              </p>
              <p className="mt-2 font-serif text-xl font-semibold italic leading-snug text-paper sm:text-2xl">
                {SCHOOL_GOAL}
              </p>
            </div>
            <div className="mt-7 grid gap-x-6 sm:grid-cols-2">
              {SCHOOL_VALUES.map(({ title }, index) => (
                <div
                  key={title}
                  className={`flex items-start gap-3 border-t border-paper/10 py-3 text-sm font-semibold text-paper ${
                    index === SCHOOL_VALUES.length - 1 ? "sm:col-span-2" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-action"
                  />
                  {title}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section
        soft
        eyebrow="Learning for a changing world"
        title="Beyond books: skills that make learning come alive."
        highlight="learning come alive."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SCHOOL_PROGRAMS.map(({ icon: Icon, name, text }, index) => (
            <article
              key={name}
              className="group relative overflow-hidden rounded-2xl border border-paper/10 bg-surface/65 p-6 transition-all duration-300 hover:border-action/40 hover:bg-surface"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-window/25 bg-window/10 text-window">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-serif text-3xl italic leading-none text-paper/45">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold leading-snug tracking-[-0.015em] text-paper sm:text-2xl">
                {name}
              </h3>
              <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-paper/70">{text}</p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px w-0 bg-gradient-to-r from-action to-gold transition-all duration-500 group-hover:w-full"
              />
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-paper/10 bg-surface/45 p-5 sm:p-6">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">
            Also offered
          </p>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {EXTRA_ENRICHMENT.map(({ icon: Icon, name, text }) => (
              <div key={name} className="flex gap-3.5">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-paper">{name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-paper/70">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-9">
          <Button asChild variant="link" className="h-auto px-0 text-base text-gold">
            <Link to="/programs">
              See all programs and enrichment <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </Section>

      <Section eyebrow="School life" title="A window into school days." highlight="school days.">
        <div className="grid gap-x-5 gap-y-11 sm:grid-cols-12 sm:gap-x-6 sm:gap-y-14 lg:gap-x-8">
          <PhotoPlate
            photo={homePhotoStory.lead}
            aspect="sm:aspect-[4/3]"
            className="sm:col-span-8"
            priority
            plate="01"
            sizes="(min-width: 640px) 62vw, 100vw"
          />
          <PhotoPlate
            photo={homePhotoStory.tall}
            aspect="sm:aspect-[3/4]"
            className="sm:col-span-4 sm:mt-10"
            plate="02"
            sizes="(min-width: 640px) 30vw, 100vw"
          />
          <PhotoPlate
            photo={homePhotoStory.arts}
            aspect="sm:aspect-[4/3]"
            className="sm:col-span-5 sm:col-start-2"
            plate="03"
            sizes="(min-width: 640px) 38vw, 100vw"
          />
          <PhotoPlate
            photo={homePhotoStory.play}
            aspect="sm:aspect-[4/3]"
            className="sm:col-span-4 sm:col-start-8 sm:mt-12"
            plate="04"
            sizes="(min-width: 640px) 30vw, 100vw"
          />
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-xl text-sm leading-relaxed text-paper/70">
            Snapshots from Future Jewels School, Franco Estates, Kwabenya — arrange a visit to see
            our campus in person.
          </p>
          <Button asChild variant="outline" className="h-10 px-5 text-sm">
            <Link to="/gallery">
              View the gallery <ArrowRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      </Section>

      <Section soft eyebrow="Watch" title="Take a tour of our school." highlight="our school.">
        <VideoCard video={campusTourVideo} />
      </Section>

      <Section
        dark
        eyebrow="Admissions"
        title="Ready to picture your child at Future Jewels School?"
        highlight="your child"
      >
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <p className="max-w-lg leading-relaxed text-paper/70">
              Tell us a little about your child and what you would like to know. Message us on
              WhatsApp or send an email, and we will help you confirm class availability, current
              fees and the next step.
            </p>
            <ul className="mt-8 flex flex-col gap-3.5 text-sm text-paper/80">
              {[
                "Ask about class availability and placement",
                "Arrange a visit to our Franco Estates campus",
                "Confirm requirements and the current fee schedule",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 border-b border-paper/10 pb-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block size-2 shrink-0 rotate-45 bg-gold"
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
              <Button asChild variant="link" className="h-11 px-2 text-gold hover:text-paper">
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

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Cpu, Info, MessageCircle, Phone, Sprout } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PhotoPlate } from "@/components/photo-plate";
import { CtaBand, PageHero, Section } from "@/components/school-shared";
import { pathwayPhotos, programPhotoStory } from "@/lib/school-photos";
import { SCHOOL_PROGRAMS } from "@/lib/school-profile";
import {
  PHONE_ALT_DISPLAY,
  PHONE_ALT_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  SITE_EMAIL,
  WHATSAPP_URL,
  seoPage,
} from "@/lib/seo";

export const Route = createFileRoute("/programs")({
  head: ({ match }) =>
    seoPage({
      title: "Programs & Curriculum | Future Jewels School, Kwabenya",
      description:
        "Programs at Future Jewels School, Kwabenya: Early Childhood, Basic School and enrichment — swimming, arts, dance, gardening, coding & robotics, public speaking, drama, creative writing, computing, keyboarding and VR exposure trips.",
      path: "/programs",
      origin: match.context.origin,
    }),
  component: Programs,
});

const pathways = [
  {
    value: "early-childhood",
    icon: Sprout,
    name: "Early Childhood",
    tagline: "Gentle, joyful beginnings",
    text: "Our early childhood programme is built on care, play and discovery. Children learn through hands-on activities, language, early numeracy, creative arts and guided play — while growing in confidence, independence, good manners and faith.",
    items: [
      "Child-centred, activity-based learning",
      "Language, phonics and early numeracy",
      "Creative arts, music and storytelling",
      "Sensory and outdoor play",
      "Christian values and good habits",
      "Caring teachers who know each child",
    ],
  },
  {
    value: "basic-school",
    icon: BookOpen,
    name: "Basic School",
    tagline: "Strong foundations, broad horizons",
    text: "At the basic level, we teach Ghana's NaCCA national curriculum alongside Oxford International curriculum materials so learners understand their world and their heritage. Lessons stay practical and project-based, with regular assessments that show real progress.",
    items: [
      "NaCCA and Oxford International curriculum",
      "Ghanaian history and culture",
      "Creative arts and religious & moral education",
      "English, Mathematics and Science foundations",
      "Computer assessments and keyboarding",
      "Character education and community involvement",
    ],
  },
  {
    value: "enrichment",
    icon: Cpu,
    name: "Enrichment & Extras",
    tagline: "Beyond the core programs",
    text: "Alongside our eight programs, learning goes beyond the classroom with computing, coding and hands-on technology — plus outdoor and creative experiences that build confidence and curiosity.",
    items: [
      "Keyboarding, computing skills and assessments",
      "Virtual reality (VR) exposure trips",
      "Coding and robotics",
      "School gardening",
      "Public speaking and confidence building",
      "Creative arts and culture",
    ],
  },
] as const;

const principles = [
  {
    title: "Child-centred",
    text: "We start with the child — their stage, their interests and the way they learn best.",
  },
  {
    title: "Activity-based & project-based",
    text: "Children learn by doing: exploring, building, asking questions and solving real problems together.",
  },
  {
    title: "Christian values & character",
    text: "Faith, moral instruction and character training are woven through the school day.",
  },
  {
    title: "Inclusive & positive climate",
    text: "We practise inclusiveness and protect the wellbeing of every learner, family and teacher.",
  },
] as const;

function Programs() {
  return (
    <main>
      <PageHero
        eyebrow="Programs & Curriculum"
        title="Learning that brings out the shine in every child."
        highlight="the shine"
        intro="Our programmes follow Ghana's NaCCA curriculum alongside Oxford International materials — taught through child-centred, activity-based learning and grounded in Christian values."
      />

      <Section
        soft
        eyebrow="Our programs"
        title="Eight programs that help every child shine."
        highlight="every child shine."
      >
        <p className="mb-8 max-w-2xl text-base leading-relaxed text-paper/75 sm:text-[1.05rem]">
          Our programs give children space to discover interests, build confidence and learn by
          doing — alongside a caring academic foundation.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SCHOOL_PROGRAMS.map(({ icon: Icon, name, text }, index) => (
            <article
              key={name}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-paper/10 bg-surface/70 p-6 transition-all duration-300 hover:border-action/40 hover:bg-surface"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-full border border-action/25 bg-action/10 text-gold">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-serif text-3xl italic leading-none text-paper/45">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold leading-snug tracking-[-0.015em] text-paper sm:text-2xl">
                {name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-paper/70">{text}</p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px w-0 bg-gradient-to-r from-action to-gold transition-all duration-500 group-hover:w-full"
              />
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Programs in action" title="Learning you can see." highlight="you can see.">
        <p className="mb-10 max-w-2xl text-base leading-relaxed text-paper/75 sm:text-[1.05rem]">
          From the swimming pool and the art easel to the computing bench and the stage — a glimpse
          of our programs in full swing.
        </p>
        <div className="grid gap-x-5 gap-y-11 sm:grid-cols-12 sm:gap-x-6 sm:gap-y-14 lg:gap-x-8">
          <PhotoPlate
            photo={programPhotoStory.swimming}
            aspect="sm:aspect-[3/4]"
            className="sm:col-span-4"
            plate="01"
            sizes="(min-width: 640px) 30vw, 100vw"
          />
          <PhotoPlate
            photo={programPhotoStory.arts}
            aspect="sm:aspect-[3/2]"
            className="sm:col-span-8"
            plate="02"
            sizes="(min-width: 640px) 62vw, 100vw"
          />
          <PhotoPlate
            photo={programPhotoStory.coding}
            aspect="sm:aspect-[4/3]"
            className="sm:col-span-4"
            plate="03"
            sizes="(min-width: 640px) 30vw, 100vw"
          />
          <PhotoPlate
            photo={programPhotoStory.music}
            aspect="sm:aspect-[4/3]"
            className="sm:col-span-4 sm:mt-10"
            plate="04"
            sizes="(min-width: 640px) 30vw, 100vw"
          />
          <PhotoPlate
            photo={programPhotoStory.speaking}
            aspect="sm:aspect-[4/3]"
            className="sm:col-span-4 sm:mt-20"
            plate="05"
            sizes="(min-width: 640px) 30vw, 100vw"
          />
          <PhotoPlate
            photo={programPhotoStory.garden}
            aspect="sm:aspect-[16/10]"
            className="sm:col-span-5"
            plate="06"
            sizes="(min-width: 640px) 38vw, 100vw"
          />
          <PhotoPlate
            photo={programPhotoStory.culture}
            aspect="sm:aspect-[16/10]"
            className="sm:col-span-7 sm:mt-10"
            plate="07"
            sizes="(min-width: 640px) 55vw, 100vw"
          />
        </div>
      </Section>

      <Section
        eyebrow="Learning pathways"
        title="From first steps to a strong foundation."
        highlight="a strong foundation."
      >
        <Tabs defaultValue="early-childhood" className="flex flex-col gap-6">
          <TabsList
            className="h-auto w-full flex-col items-stretch justify-start gap-1 rounded-2xl border border-paper/10 bg-night-2/80 p-1.5 backdrop-blur sm:flex-row"
            aria-label="Learning pathways"
          >
            {pathways.map(({ value, icon: Icon, name }, index) => (
              <TabsTrigger
                key={value}
                value={value}
                className="group relative flex-1 gap-2.5 whitespace-normal rounded-xl px-4 py-3.5 text-left text-sm font-semibold text-paper/70 transition-all hover:bg-paper/[0.04] hover:text-paper data-[state=active]:bg-surface data-[state=active]:text-paper data-[state=active]:shadow-[0_18px_40px_-24px_rgba(43,38,33,0.35)] sm:justify-center sm:text-center [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-trust data-[state=active]:[&_svg]:text-gold"
              >
                <span className="hidden font-serif text-xs italic text-paper/65 lg:inline">
                  0{index + 1}
                </span>
                <Icon aria-hidden="true" />
                <span>{name}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-5 bottom-0 h-0.5 origin-center scale-x-0 rounded-full bg-gradient-to-r from-action to-gold transition-transform duration-300 group-data-[state=active]:scale-x-100"
                />
              </TabsTrigger>
            ))}
          </TabsList>

          {pathways.map(({ value, icon: Icon, name, tagline, text, items }, index) => {
            const photo = pathwayPhotos[value];
            return (
              <TabsContent
                key={value}
                value={value}
                forceMount
                className="mt-0 data-[state=inactive]:hidden"
              >
                <Card className="glass-panel facet rounded-none border-paper/10 text-paper shadow-none">
                  <figure className="relative overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className={`h-52 w-full object-cover sm:h-64 lg:h-72 ${photo.position ?? ""}`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 px-5 pb-4 font-serif text-sm italic text-white sm:px-8 lg:px-10">
                      <span
                        aria-hidden="true"
                        className="inline-block size-1.5 shrink-0 rotate-45 bg-action"
                      />
                      {photo.caption}
                    </figcaption>
                  </figure>

                  <CardHeader className="gap-5 space-y-0 p-6 sm:p-8 lg:p-10">
                    <div className="flex items-start justify-between gap-6">
                      <span className="grid size-13 place-items-center rounded-full border border-action/30 bg-action/10 text-gold">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-5xl italic leading-none text-paper/40 sm:text-6xl">
                        0{index + 1}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">
                        {tagline}
                      </p>
                      <CardTitle className="font-serif text-3xl font-semibold leading-[1.08] tracking-[-0.02em] text-paper sm:text-4xl">
                        {name}
                      </CardTitle>
                    </div>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-7 px-6 pb-8 sm:px-8 lg:px-10">
                    <p className="max-w-3xl text-base leading-relaxed text-paper/75 sm:text-[1.05rem]">
                      {text}
                    </p>
                    <div className="hairline h-px w-full" />
                    <div>
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-paper/65">
                        What this includes
                      </p>
                      <ul className="mt-4 grid gap-x-10 gap-y-3 text-sm text-paper/85 sm:grid-cols-2">
                        {items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 border-b border-paper/[0.07] pb-3 last:border-b-0 sm:last:border-b"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-action"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>

                  <CardFooter className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/10 px-6 py-5 sm:px-8 lg:px-10">
                    <span className="text-xs leading-relaxed text-paper/70">
                      Availability, placement and current fees are confirmed directly by the school.
                    </span>
                    <Button asChild variant="brand" className="h-11 px-5">
                      <Link to="/contact">
                        Ask about admissions <ArrowRight data-icon="inline-end" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      </Section>

      <Section
        soft
        eyebrow="How we teach"
        title="Four commitments behind every lesson."
        highlight="every lesson."
      >
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(({ title, text }, index) => (
            <article key={title} className="group relative border-t border-paper/10 pt-6">
              <span
                aria-hidden="true"
                className="absolute -top-px left-0 h-px w-14 bg-gradient-to-r from-action to-gold transition-all duration-500 group-hover:w-28"
              />
              <div className="flex items-center justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="inline-block size-2.5 rotate-45 bg-action transition-transform duration-300 group-hover:rotate-[135deg]"
                />
                <span className="font-serif text-2xl italic leading-none text-paper/45">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 font-serif text-xl font-semibold leading-snug tracking-[-0.01em] text-paper">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/70">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Good to know" title="Classes, placement and fees." highlight="placement">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <Alert className="facet relative overflow-hidden rounded-none border-action/30 bg-tint p-6 sm:p-8">
            <Info aria-hidden="true" className="text-gold" />
            <AlertTitle className="font-serif text-2xl font-semibold tracking-[-0.01em] text-paper">
              Every family's needs are different
            </AlertTitle>
            <AlertDescription className="mt-3 leading-relaxed text-paper/70">
              <p>
                Class availability, placement and fees can change through the year. Call, WhatsApp
                or email us and we will confirm which classes currently have space, how placement
                works for your child and the current fee schedule.
              </p>
              <p className="mt-3">
                Email{" "}
                <a
                  className="font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold"
                  href={`mailto:${SITE_EMAIL}`}
                >
                  {SITE_EMAIL}
                </a>{" "}
                or call {PHONE_DISPLAY} or {PHONE_ALT_DISPLAY}.
              </p>
            </AlertDescription>
          </Alert>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="brand" className="h-12 px-6 text-base">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <MessageCircle data-icon="inline-start" /> WhatsApp us
              </a>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6 text-base">
              <a href={PHONE_HREF}>
                <Phone data-icon="inline-start" /> {PHONE_DISPLAY}
              </a>
            </Button>
            <Button asChild variant="outline" className="h-12 px-6 text-base">
              <a href={PHONE_ALT_HREF}>
                <Phone data-icon="inline-start" /> {PHONE_ALT_DISPLAY}
              </a>
            </Button>
          </div>
        </div>
      </Section>

      <CtaBand
        title="See our programmes in action."
        highlight="in action."
        text="Book a visit to our Franco Estates campus, meet our teachers and see a school day at Future Jewels School for yourself."
      />
    </main>
  );
}

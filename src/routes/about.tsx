import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, HeartHandshake, Lightbulb, Sparkles, Users } from "lucide-react";

import { CtaBand, Eyebrow, PageHero, Section } from "@/components/school-shared";
import { FOUNDED_YEAR, MOTTO, SITE_NAME, SITE_TAGLINE, seoPage } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: ({ match }) =>
    seoPage({
      title: "About Future Jewels School | Kwabenya, Accra",
      description: `Meet ${SITE_NAME} — a Christian-based early childhood and basic school in Franco Estates, Kwabenya, Accra. ${MOTTO}.`,
      path: "/about",
      origin: match.context.origin,
    }),
  component: About,
});

const values = [
  {
    icon: HeartHandshake,
    title: "Faith and character",
    text: "Christian values, moral instruction and character training sit at the heart of school life. We want our children to grow in honesty, respect, kindness and responsibility.",
  },
  {
    icon: Users,
    title: "Total child development",
    text: "We care for the whole child — physical, cognitive, moral and socio-emotional growth — in a rich academic environment where every learner is encouraged to thrive.",
  },
  {
    icon: Lightbulb,
    title: "Inclusiveness and wellbeing",
    text: "We practise inclusiveness and nurture a positive school climate. The wellbeing of our learners, families and team is a priority.",
  },
  {
    icon: BookOpen,
    title: "Learning by doing",
    text: "Project-based, activity-based lessons make learning practical and memorable — children discover, question and create rather than simply memorise.",
  },
] as const;

function About() {
  return (
    <main>
      <PageHero
        eyebrow="About Future Jewels School"
        title="A bright start, rooted in faith and care."
        highlight="rooted in faith and care."
        intro="Future Jewels School is a Christian-based early childhood and basic school in Franco Estates, Kwabenya. We exist to raise confident, compassionate, well-rounded learners — one jewel at a time."
      />

      <Section
        eyebrow="Who we are"
        title="Total child development, one jewel at a time."
        highlight="one jewel at a time."
      >
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-14">
          <div className="flex flex-col gap-5 text-base leading-relaxed text-paper/70 sm:text-[1.05rem]">
            <p>
              At Future Jewels School, we believe every child is a jewel with extraordinary
              potential waiting to shine. Our work is to give that potential room to grow — through
              strong academics, Christian values and a school community where every learner is known
              and included.
            </p>
            <p>
              We describe our approach as total child development: caring for each child's physical,
              cognitive, moral and socio-emotional growth in a rich academic environment. From early
              childhood through basic school, lessons are child-centred and activity-based, with
              Oxford International curriculum elements paired with Ghanaian content.
            </p>
            <p>
              Our motto, “{MOTTO}”, is more than a phrase on our badge. It is the confidence we work
              to build in every child who walks through our doors.
            </p>
            <div aria-hidden="true" className="gold-rule mt-2 h-px w-28" />
          </div>

          <div className="grid gap-5">
            <article className="glass-panel facet relative overflow-hidden rounded-none p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-16 size-44 rotate-45 border border-gold/20"
              />
              <Eyebrow>Our vision</Eyebrow>
              <p className="mt-5 max-w-md text-balance font-serif text-[1.85rem] font-semibold italic leading-[1.12] tracking-[-0.02em] text-paper sm:text-4xl">
                Raising quality <span className="text-gold">global citizens.</span>
              </p>
            </article>

            <article className="facet relative overflow-hidden rounded-none border border-action/25 bg-tint p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 rotate-45 bg-action shadow-[0_0_18px_var(--action)]"
                />
                <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  Our mission
                </h3>
              </div>
              <p className="mt-4 leading-relaxed text-paper/75">
                To provide total child development care, focusing on each child's physical,
                cognitive, moral and socio-emotional growth in a rich academic environment — so
                every learner can reach their full potential.
              </p>
            </article>
          </div>
        </div>
      </Section>

      <Section
        soft
        eyebrow="What we believe"
        title="Values that shape every school day."
        highlight="every school day."
      >
        <div className="grid gap-px overflow-hidden rounded-2xl border border-paper/10 bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }, index) => (
            <article
              key={title}
              className="group relative flex h-full flex-col bg-night-2/95 p-6 transition-colors duration-300 hover:bg-surface/85 sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px w-0 bg-gradient-to-r from-action to-gold transition-all duration-500 group-hover:w-full"
              />
              <div className="flex items-start justify-between gap-4">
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
              <p className="mt-3 text-sm leading-relaxed text-paper/60">{text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Our story"
        title={`Rooted in Kwabenya since ${FOUNDED_YEAR}.`}
        highlight="Kwabenya"
      >
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14">
          <div className="flex flex-col gap-5 text-base leading-relaxed text-paper/70 sm:text-[1.05rem]">
            <p>
              Future Jewels School was founded in {FOUNDED_YEAR} with a simple conviction: quality
              education should begin early, be rooted in strong values and be within reach of
              families in our community.
            </p>
            <p>
              Today we are a basic school in Franco Estates, off the ACP–Kwabenya Road, where
              children learn in a positive, inclusive school climate. Our teachers know their
              learners personally, and our parents are partners in every step of the journey.
            </p>
            <p>
              From computing and coding to gardening and creative arts, we want our children to be
              curious, confident and ready for the opportunities of a changing world.
            </p>
          </div>

          <figure className="facet relative overflow-hidden rounded-none border border-paper/10 bg-ink p-7 text-paper sm:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_12%,rgba(242,106,27,0.22),transparent_58%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-48 rotate-45 border border-paper/10"
            />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <span aria-hidden="true" className="text-gold">
                  <Sparkles className="size-6" />
                </span>
                <span className="font-serif text-6xl font-semibold italic leading-none text-gold/80 sm:text-7xl">
                  {FOUNDED_YEAR}
                </span>
              </div>
              <blockquote className="mt-8 text-balance font-serif text-[1.85rem] font-semibold italic leading-[1.12] tracking-[-0.02em] sm:text-[2.35rem]">
                “{SITE_TAGLINE}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-paper/10 pt-5 text-sm text-paper/60">
                <span aria-hidden="true" className="inline-block size-2 rotate-45 bg-action" />
                {SITE_NAME} · Franco Estates, Kwabenya
              </figcaption>
            </div>
          </figure>
        </div>
      </Section>

      <CtaBand highlight="see our school" />
    </main>
  );
}

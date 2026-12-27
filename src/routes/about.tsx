import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, HeartHandshake, Lightbulb, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CtaBand, PageHero, Section } from "@/components/school-shared";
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
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="flex flex-col gap-4 leading-relaxed text-ink-soft">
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
          </div>
          <div className="grid gap-4">
            <Card className="facet rounded-none border-ink/10 bg-card">
              <CardHeader>
                <CardTitle className="font-serif text-xl font-semibold leading-snug tracking-normal text-ink">
                  Our vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-serif text-2xl font-semibold leading-snug text-ink">
                  Raising quality global citizens.
                </p>
              </CardContent>
            </Card>
            <Card className="facet rounded-none border-action/20 bg-tint">
              <CardHeader>
                <CardTitle className="font-serif text-xl font-semibold leading-snug tracking-normal text-ink">
                  Our mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-ink-soft">
                  To provide total child development care, focusing on each child's physical,
                  cognitive, moral and socio-emotional growth in a rich academic environment — so
                  every learner can reach their full potential.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </Section>

      <Section
        soft
        eyebrow="What we believe"
        title="Values that shape every school day."
        highlight="every school day."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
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
      </Section>

      <Section
        eyebrow="Our story"
        title={`Rooted in Kwabenya since ${FOUNDED_YEAR}.`}
        highlight="Kwabenya"
      >
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="flex flex-col gap-4 leading-relaxed text-ink-soft">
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
          <figure className="facet bg-ink p-7 text-paper sm:p-9">
            <span aria-hidden="true" className="block font-serif text-6xl leading-none text-action">
              “
            </span>
            <blockquote className="mt-2 text-balance font-serif text-3xl font-semibold italic leading-tight sm:text-4xl">
              {SITE_TAGLINE}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-sm text-paper/60">
              <span aria-hidden="true" className="inline-block size-2 rotate-45 bg-action" />
              {SITE_NAME} · Franco Estates, Kwabenya
            </figcaption>
          </figure>
        </div>
      </Section>

      <CtaBand highlight="see our school" />
    </main>
  );
}

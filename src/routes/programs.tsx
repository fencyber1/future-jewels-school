import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Cpu, Info, MessageCircle, Phone, Sprout } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CtaBand, PageHero, Section } from "@/components/school-shared";
import { PHONE_DISPLAY, PHONE_HREF, SITE_EMAIL, WHATSAPP_URL, seoPage } from "@/lib/seo";

export const Route = createFileRoute("/programs")({
  head: ({ match }) =>
    seoPage({
      title: "Programs & Curriculum | Future Jewels School, Kwabenya",
      description:
        "Programmes at Future Jewels School, Kwabenya: Early Childhood, Basic School and enrichment — coding & robotics, VR exposure trips, keyboarding, gardening.",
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
    text: "At the basic level, we pair Oxford International curriculum elements with Ghanaian content so learners understand their world and their heritage. Lessons stay practical and project-based, with regular assessments that show real progress.",
    items: [
      "Oxford International curriculum elements",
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
    name: "Enrichment & Future-Ready Learning",
    tagline: "Skills for a changing world",
    text: "Learning goes beyond the classroom with computing, coding and hands-on technology — plus outdoor and creative experiences that build confidence and curiosity.",
    items: [
      "Coding and robotics",
      "Keyboarding and computing skills",
      "Virtual reality (VR) exposure trips",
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
        intro="Our programmes pair Oxford International curriculum elements with rich Ghanaian content — taught through child-centred, activity-based learning and grounded in Christian values."
      />

      <Section
        eyebrow="Learning pathways"
        title="From first steps to a strong foundation."
        highlight="a strong foundation."
      >
        <Tabs defaultValue="early-childhood" className="flex flex-col gap-6">
          <TabsList
            className="h-auto w-full flex-col items-stretch justify-start gap-1 rounded-xl bg-muted p-1.5 sm:flex-row"
            aria-label="Learning pathways"
          >
            {pathways.map(({ value, icon: Icon, name }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="flex-1 gap-2 whitespace-normal rounded-lg px-4 py-3 text-left text-sm font-semibold text-muted-foreground transition-all hover:text-ink data-[state=active]:bg-card data-[state=active]:text-ink sm:justify-center sm:text-center [&_svg]:size-4 [&_svg]:shrink-0"
              >
                <Icon aria-hidden="true" />
                <span>{name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {pathways.map(({ value, icon: Icon, name, tagline, text, items }) => (
            <TabsContent
              key={value}
              value={value}
              forceMount
              className="mt-0 data-[state=inactive]:hidden"
            >
              <Card className="border-ink/10 bg-card shadow-sm">
                <CardHeader className="gap-4 space-y-0">
                  <span className="grid size-12 place-items-center rounded-xl bg-tint text-trust">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <CardDescription className="text-sm font-semibold text-trust">
                      {tagline}
                    </CardDescription>
                    <CardTitle className="font-serif text-2xl font-semibold leading-tight tracking-normal text-ink sm:text-3xl">
                      {name}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                  <p className="max-w-3xl leading-relaxed text-ink-soft">{text}</p>
                  <Separator />
                  <ul className="grid gap-x-8 gap-y-3 text-sm text-ink sm:grid-cols-2">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-action"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild variant="brand" className="h-10 px-4">
                    <Link to="/contact">
                      Ask about admissions <ArrowRight data-icon="inline-end" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      <Section
        soft
        eyebrow="How we teach"
        title="Four commitments behind every lesson."
        highlight="every lesson."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map(({ title, text }) => (
            <Card
              key={title}
              className="h-full border-ink/10 bg-surface shadow-sm transition-shadow hover:shadow-lg"
            >
              <CardHeader className="space-y-3">
                <span aria-hidden="true" className="inline-block size-3 rotate-45 bg-action" />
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

      <Section eyebrow="Good to know" title="Classes, placement and fees." highlight="placement">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <Alert className="border-action/30 bg-tint">
            <Info aria-hidden="true" />
            <AlertTitle className="font-serif text-lg font-semibold tracking-normal text-ink">
              Every family's needs are different
            </AlertTitle>
            <AlertDescription className="mt-1 leading-relaxed text-ink-soft">
              <p>
                Class availability, placement and fees can change through the year. Call, WhatsApp
                or email us and we will confirm which classes currently have space, how placement
                works for your child and the current fee schedule.
              </p>
              <p className="mt-3">
                Email{" "}
                <a
                  className="font-semibold text-trust underline decoration-action/50 underline-offset-4 hover:decoration-action"
                  href={`mailto:${SITE_EMAIL}`}
                >
                  {SITE_EMAIL}
                </a>{" "}
                or call {PHONE_DISPLAY}.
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
                <Phone data-icon="inline-start" /> Call us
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

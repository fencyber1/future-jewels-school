import { createFileRoute } from "@tanstack/react-router";
import { Info } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CtaBand, PageHero, Section } from "@/components/school-shared";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: ({ match }) =>
    seoPage({
      title: "Gallery | Future Jewels School, Kwabenya, Accra",
      description:
        "A glimpse of school life at Future Jewels School, Kwabenya — classrooms, reading corners, play and hands-on learning. Contact us to arrange a visit.",
      path: "/gallery",
      origin: match.context.origin,
    }),
  component: Gallery,
});

const photos: Array<{ src: string; alt: string }> = [
  {
    src: "/images/early-years.jpg",
    alt: "A young child exploring a toy camera in an early years room (illustrative image)",
  },
  {
    src: "/images/classroom.jpg",
    alt: "A bright, tidy classroom with desks and a chalkboard (illustrative image)",
  },
  {
    src: "/images/outdoor-play.jpg",
    alt: "A child building a tower with colourful wooden blocks (illustrative image)",
  },
  {
    src: "/images/reading.jpg",
    alt: "An apple, pencils and alphabet blocks beside a stack of books (illustrative image)",
  },
  {
    src: "/images/library.jpg",
    alt: "A bright library reading area with bookshelves (illustrative image)",
  },
  {
    src: "/images/students-arrival.jpg",
    alt: "Young pupils with backpacks arriving at school (illustrative image)",
  },
  {
    src: "/images/early-blocks.jpg",
    alt: "Children playing a ball game on a grassy field (illustrative image)",
  },
  {
    src: "/images/books.jpg",
    alt: "A stack of colourful books (illustrative image)",
  },
];

function Gallery() {
  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title="A glimpse of school life."
        highlight="school life."
        intro="Bright classrooms, reading corners, play and hands-on discovery — a look at the kind of days children enjoy at school."
      />

      <Section
        eyebrow="School life"
        title="Learning, playing and growing together."
        highlight="growing together."
      >
        <Alert className="mb-8 max-w-3xl border-action/30 bg-tint">
          <Info aria-hidden="true" />
          <AlertTitle className="font-serif text-lg font-semibold tracking-normal text-ink">
            Illustrative imagery
          </AlertTitle>
          <AlertDescription className="mt-1 text-ink-soft">
            <p>
              The photos on this page are placeholder stock images for now. Contact us to arrange a
              visit and see our real campus in Franco Estates, Kwabenya.
            </p>
          </AlertDescription>
        </Alert>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="facet-sm group aspect-square w-full overflow-hidden border border-ink/10 bg-surface"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </figure>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Come and see our school in Kwabenya."
        highlight="in Kwabenya."
        text="Photos are only a start. Book a visit to walk our campus, meet our team and picture your child at Future Jewels School."
      />
    </main>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useCallback, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { CtaBand, PageHero, Section } from "@/components/school-shared";
import { cn } from "@/lib/utils";
import { seoPage } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  head: ({ match }) =>
    seoPage({
      title: "Gallery | Future Jewels School, Kwabenya, Accra",
      description:
        "A glimpse of school life at Future Jewels School, Kwabenya — classrooms, reading corners, play, competitions, events, community work, clubs, computing and our science lab. Contact us to arrange a visit.",
      path: "/gallery",
      origin: match.context.origin,
    }),
  component: Gallery,
});

type GalleryCategory =
  "School life" | "Competitions" | "Events" | "Community" | "Extra-curricular" | "Lab & computing";

const categories: GalleryCategory[] = [
  "School life",
  "Competitions",
  "Events",
  "Community",
  "Extra-curricular",
  "Lab & computing",
];

const photos: Array<{
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
  layout?: string;
  position?: string;
}> = [
  {
    src: "/images/school-reading-together.jpg",
    alt: "Four pupils in Future Jewels School uniforms reading books together in the school corridor",
    caption: "Reading together",
    category: "School life",
    width: 1080,
    height: 777,
    layout: "col-span-2 row-span-2",
  },
  {
    src: "/images/gallery/events/cultural-performance.jpg",
    alt: "Pupils in colourful traditional dress take part in a cultural performance on stage, with one speaking into a microphone",
    caption: "Cultural performance",
    category: "Events",
    width: 1080,
    height: 602,
    layout: "col-span-2",
  },
  {
    src: "/images/gallery/competition/young-public-speaker.jpg",
    alt: "A Future Jewels School pupil wearing a medal stands with an adult at a Young Public Speaker event",
    caption: "Young Public Speaker",
    category: "Competitions",
    width: 1080,
    height: 1061,
  },
  {
    src: "/images/gallery/lab-computing/science-laboratory.jpg",
    alt: "The bright science laboratory at Future Jewels School with grouped worktables, white stools, microscopes and colourful science posters",
    caption: "Science laboratory",
    category: "Lab & computing",
    width: 1020,
    height: 574,
  },
  {
    src: "/images/school-classroom-hands-up.jpg",
    alt: "Pupils in Future Jewels School uniforms raising their hands and smiling during a lesson, with their teacher nearby",
    caption: "An active classroom",
    category: "School life",
    width: 1080,
    height: 720,
  },
  {
    src: "/images/school-early-years-play.jpg",
    alt: "A teacher sitting on the floor with young children in Future Jewels School uniforms, playing with colourful building blocks",
    caption: "Learning through play",
    category: "School life",
    width: 1080,
    height: 720,
  },
  {
    src: "/images/school-library-workbooks.jpg",
    alt: "A boy and a girl in Future Jewels School uniforms sitting at their desks with open workbooks in front of bookshelves",
    caption: "Focused learners",
    category: "School life",
    width: 1080,
    height: 720,
  },
  {
    src: "/images/school-reading-pair.jpg",
    alt: "A girl and a boy in Future Jewels School uniforms reading an open book together in the school corridor",
    caption: "Reading side by side",
    category: "School life",
    width: 1080,
    height: 720,
  },
  {
    src: "/images/gallery/competition/certificate-winners.jpg",
    alt: "Three pupils smile as they hold their certificates after a competition",
    caption: "Certificate winners",
    category: "Competitions",
    width: 1080,
    height: 1051,
  },
  {
    src: "/images/gallery/competition/medal-and-certificate.jpg",
    alt: "A pupil in school uniform proudly holds a certificate and displays a medal at an awards event",
    caption: "Medal and certificate",
    category: "Competitions",
    width: 1075,
    height: 1080,
  },
  {
    src: "/images/gallery/competition/reading-challenge-feature.jpg",
    alt: "A newspaper feature celebrating young readers in a library reading challenge",
    caption: "Reading challenge feature",
    category: "Competitions",
    width: 1080,
    height: 1080,
  },
  {
    src: "/images/gallery/competition/ucmas-national-competition.jpg",
    alt: "A congratulatory graphic celebrating a Future Jewels School pupil's second-place finish at the UCMAS National Competition 2026",
    caption: "UCMAS National Competition",
    category: "Competitions",
    width: 1080,
    height: 1050,
  },
  {
    src: "/images/gallery/events/creative-art-session.jpg",
    alt: "Young pupils gather around a table painting with bright colours during a creative art session",
    caption: "Creative art session",
    category: "Events",
    width: 999,
    height: 1080,
  },
  {
    src: "/images/gallery/events/osagyefo-memorial-visit.jpg",
    alt: "A group of pupils in school uniform pose for a photo in front of the Osagyefo memorial during a school visit",
    caption: "Osagyefo memorial visit",
    category: "Events",
    width: 1080,
    height: 1054,
  },
  {
    src: "/images/gallery/events/christmas-celebration.jpg",
    alt: "Two pupils in festive hats smile through a Merry Christmas photo frame at a school celebration",
    caption: "Christmas celebration",
    category: "Events",
    width: 1301,
    height: 2312,
  },
  {
    src: "/images/gallery/community/community-clean-up.jpg",
    alt: "Pupils in orange shirts sweep and tidy an outdoor area during a community clean-up",
    caption: "Community clean-up",
    category: "Community",
    width: 1080,
    height: 472,
  },
  {
    src: "/images/gallery/community/shelter-visit.jpg",
    alt: "Pupils and staff from Future Jewels School visit a children's shelter with donations",
    caption: "Shelter visit",
    category: "Community",
    width: 1080,
    height: 1007,
  },
  {
    src: "/images/gallery/community/sharing-provisions.jpg",
    alt: "Care packages and provisions arranged on a table for donation to a children's shelter",
    caption: "Sharing provisions",
    category: "Community",
    width: 1080,
    height: 1019,
  },
  {
    src: "/images/gallery/community/character-talk-show.jpg",
    alt: "Pupils sit on stage with gifts during the FJS Character Talk Show",
    caption: "Character Talk Show",
    category: "Community",
    width: 906,
    height: 630,
  },
  {
    src: "/images/gallery/community/mini-library-project.jpg",
    alt: "Pupils and a teacher stand beside a community mini library book box",
    caption: "Mini library project",
    category: "Community",
    width: 1080,
    height: 611,
  },
  {
    src: "/images/gallery/extracurricular/music-keyboard.jpg",
    alt: "A pupil in school uniform concentrates while playing a keyboard during a music session",
    caption: "Music and keyboard",
    category: "Extra-curricular",
    width: 1080,
    height: 639,
  },
  {
    src: "/images/gallery/extracurricular/outdoor-painting.jpg",
    alt: "Pupils paint colourful pictures at easels during an outdoor art session",
    caption: "Painting outdoors",
    category: "Extra-curricular",
    width: 1080,
    height: 605,
  },
  {
    src: "/images/gallery/extracurricular/swimming-lesson-group.jpg",
    alt: "A group of pupils in swimming gear gather beside the pool for a swimming lesson",
    caption: "Swimming lesson",
    category: "Extra-curricular",
    width: 1301,
    height: 2312,
  },
  {
    src: "/images/gallery/extracurricular/poolside-pupil.jpg",
    alt: "A young pupil in swimming gear stands beside the pool and smiles for the camera",
    caption: "Poolside confidence",
    category: "Extra-curricular",
    width: 607,
    height: 1080,
    position: "object-[50%_10%]",
  },
  {
    src: "/images/gallery/extracurricular/computing-class.jpg",
    alt: "Pupils work on laptops in a computing class while a teacher guides them",
    caption: "Computing class",
    category: "Extra-curricular",
    width: 1080,
    height: 608,
  },
  {
    src: "/images/gallery/lab-computing/computing-room.jpg",
    alt: "The school's computing room with rows of desktop computers and chairs ready for a lesson",
    caption: "Computing room",
    category: "Lab & computing",
    width: 1020,
    height: 574,
  },
  {
    src: "/images/gallery/lab-computing/science-resources.jpg",
    alt: "A high-angle view of the science laboratory showing microscopes on worktables and shelves of science resources",
    caption: "Science resources",
    category: "Lab & computing",
    width: 1020,
    height: 574,
  },
];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory | "All">("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const visiblePhotos =
    activeCategory === "All" ? photos : photos.filter((photo) => photo.category === activeCategory);
  const activePhoto = activeIndex === null ? null : visiblePhotos[activeIndex];

  const showPrev = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? index : (index + visiblePhotos.length - 1) % visiblePhotos.length,
    );
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index === null ? index : (index + 1) % visiblePhotos.length));
  }, [visiblePhotos.length]);

  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title="A glimpse of school life."
        highlight="school life."
        intro="Real moments from Future Jewels School — classroom learning, play, competitions, events, community outreach, clubs, computing and our science lab."
      />

      <Section
        eyebrow="School life"
        title="Learning, playing and growing together."
        highlight="growing together."
      >
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filter gallery by category"
            className="flex flex-wrap gap-2"
          >
            {(["All", ...categories] as const).map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  setActiveIndex(null);
                }}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
                  activeCategory === category
                    ? "border-action bg-action text-action-foreground"
                    : "border-paper/15 bg-night-2/60 text-paper/75 hover:border-gold/50 hover:text-paper",
                )}
              >
                {category}
              </button>
            ))}
          </div>
          <p
            aria-live="polite"
            className="shrink-0 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-paper/65"
          >
            {visiblePhotos.length} of {photos.length} moments
          </p>
        </div>

        <div className="grid auto-rows-[8.5rem] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[10.5rem] lg:auto-rows-[12.5rem] lg:grid-cols-4 lg:gap-4">
          {visiblePhotos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Open larger image: ${photo.caption}`}
              className={cn(
                "facet-sm group relative block size-full overflow-hidden rounded-none border border-paper/10 bg-surface text-left outline-none transition-colors duration-300 hover:border-gold/45 focus-visible:border-gold",
                photo.layout,
              )}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className={cn(
                  "size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] group-focus-visible:scale-[1.05]",
                  photo.position,
                )}
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-95 group-focus-visible:opacity-95"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 top-3 grid size-8 place-items-center rounded-full border border-paper/15 bg-night/60 text-paper/80 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <Maximize2 className="size-3.5" />
              </span>
              <span className="absolute inset-x-0 bottom-0 flex translate-y-1.5 items-center gap-2.5 p-4 text-sm font-semibold text-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <span
                  aria-hidden="true"
                  className="inline-block size-1.5 shrink-0 rotate-45 bg-gold"
                />
                {photo.caption}
              </span>
            </button>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Come and see our school in Kwabenya."
        highlight="in Kwabenya."
        text="Photos are only a start. Book a visit to walk our campus, meet our team and picture your child at Future Jewels School."
      />

      <Dialog
        open={activeIndex !== null}
        onOpenChange={(open) => {
          if (!open) setActiveIndex(null);
        }}
      >
        <DialogContent
          className="glass-panel max-w-5xl gap-0 overflow-hidden rounded-none border-paper/15 p-0 text-paper shadow-2xl shadow-black/30 [&>button:last-child]:hidden"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              showPrev();
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              showNext();
            }
          }}
        >
          {activePhoto && activeIndex !== null ? (
            <>
              <DialogTitle className="sr-only">{activePhoto.caption}</DialogTitle>
              <DialogDescription className="sr-only">
                Photo {activeIndex + 1} of {visiblePhotos.length}. Use the left and right arrow keys
                to move between images.
              </DialogDescription>

              <div className="relative bg-ink">
                <img
                  key={activePhoto.src}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  className="mx-auto max-h-[68vh] w-full object-contain"
                />
                <DialogClose
                  className="absolute right-3 top-3 grid size-10 place-items-center rounded-full border border-paper/20 bg-night/75 text-paper backdrop-blur transition-colors hover:border-gold/60 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label="Close image viewer"
                >
                  <X className="size-4" aria-hidden="true" />
                </DialogClose>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-paper/10 bg-night-2/90 px-4 py-3.5 sm:px-6">
                <Button
                  type="button"
                  variant="onDark"
                  size="icon"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="shrink-0"
                >
                  <ChevronLeft />
                </Button>
                <div className="min-w-0 text-center">
                  <p className="truncate font-serif text-base font-semibold text-paper sm:text-lg">
                    {activePhoto.caption}
                  </p>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-paper/65">
                    Future Jewels School · {activeIndex + 1} / {visiblePhotos.length}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="onDark"
                  size="icon"
                  onClick={showNext}
                  aria-label="Next image"
                  className="shrink-0"
                >
                  <ChevronRight />
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </main>
  );
}

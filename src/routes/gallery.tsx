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
        "A glimpse of school life at Future Jewels School, Kwabenya — classrooms, reading corners, play and hands-on learning. Contact us to arrange a visit.",
      path: "/gallery",
      origin: match.context.origin,
    }),
  component: Gallery,
});

const photos: Array<{
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  layout?: string;
}> = [
  {
    src: "/images/school-reading-together.jpg",
    alt: "Four pupils in Future Jewels School uniforms reading books together in the school corridor",
    caption: "Reading together",
    width: 1080,
    height: 777,
    layout: "col-span-2 row-span-2",
  },
  {
    src: "/images/school-classroom-hands-up.jpg",
    alt: "Pupils in Future Jewels School uniforms raising their hands and smiling during a lesson, with their teacher nearby",
    caption: "An active classroom",
    width: 1080,
    height: 720,
  },
  {
    src: "/images/school-early-years-play.jpg",
    alt: "A teacher sitting on the floor with young children in Future Jewels School uniforms, playing with colourful building blocks",
    caption: "Learning through play",
    width: 1080,
    height: 720,
  },
  {
    src: "/images/school-library-workbooks.jpg",
    alt: "A boy and a girl in Future Jewels School uniforms sitting at their desks with open workbooks in front of bookshelves",
    caption: "Focused learners",
    width: 1080,
    height: 720,
  },
  {
    src: "/images/school-reading-pair.jpg",
    alt: "A girl and a boy in Future Jewels School uniforms reading an open book together in the school corridor",
    caption: "Reading side by side",
    width: 1080,
    height: 720,
  },
];

function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  const showPrev = useCallback(() => {
    setActiveIndex((index) =>
      index === null ? index : (index + photos.length - 1) % photos.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((index) => (index === null ? index : (index + 1) % photos.length));
  }, []);

  return (
    <main>
      <PageHero
        eyebrow="Gallery"
        title="A glimpse of school life."
        highlight="school life."
        intro="Real moments from school days at Future Jewels School — reading together, active lessons, play and hands-on discovery."
      />

      <Section
        eyebrow="School life"
        title="Learning, playing and growing together."
        highlight="growing together."
      >
        <div className="grid auto-rows-[8.5rem] grid-cols-2 gap-3 sm:auto-rows-[10.5rem] lg:auto-rows-[12.5rem] lg:grid-cols-4 lg:gap-4">
          {photos.map((photo, index) => (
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
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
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
          className="glass-panel max-w-5xl gap-0 overflow-hidden rounded-none border-paper/15 p-0 text-paper shadow-2xl shadow-black/60 [&>button:last-child]:hidden"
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
                Photo {activeIndex + 1} of {photos.length}. Use the left and right arrow keys to
                move between images.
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
                    Future Jewels School · {activeIndex + 1} / {photos.length}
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

import { Play } from "lucide-react";
import { useRef, useState } from "react";

import type { SchoolVideo } from "@/lib/school-videos";
import { cn } from "@/lib/utils";

/**
 * An editorial video card: a tall matted poster in the same "heritage
 * prospectus" frame as the photo plates, with the film's summary set beside it.
 * Nothing plays (or downloads the video) until the visitor taps play.
 */
export function VideoCard({
  video,
  reverse = false,
  className,
}: {
  video: SchoolVideo;
  /** Put the video on the right and the summary on the left at desktop sizes. */
  reverse?: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);

  const handlePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (ended) {
      el.currentTime = 0;
      setEnded(false);
    }
    setStarted(true);
    void el.play().catch(() => setStarted(false));
  };

  const showOverlay = !started || ended;

  return (
    <article
      className={cn(
        "grid items-center gap-9 lg:gap-16",
        reverse
          ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]"
          : "lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]",
        className,
      )}
    >
      <figure
        className={cn(
          "relative mx-auto w-full max-w-[19rem] sm:max-w-[20rem]",
          reverse && "lg:order-2",
        )}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -z-10 size-36 rotate-45 border border-gold/25",
            reverse ? "-left-6 -top-6" : "-right-6 -top-6",
          )}
        />
        <div className="photo-mat facet relative overflow-hidden">
          <div className="relative aspect-[9/16] overflow-hidden bg-black">
            <video
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              width={video.width}
              height={video.height}
              playsInline
              preload="metadata"
              controls={started}
              onEnded={() => setEnded(true)}
              className="absolute inset-0 size-full bg-black object-cover"
            />

            {showOverlay ? (
              <button
                type="button"
                onClick={handlePlay}
                aria-label={`${ended ? "Replay" : "Play"} video: ${video.title}`}
                className="group/play absolute inset-0 z-10 grid place-items-center bg-gradient-to-b from-black/20 via-transparent to-black/45 p-5 transition-colors duration-300 hover:from-black/30 hover:to-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
              >
                <span className="flex flex-col items-center gap-3">
                  <span className="grid size-16 place-items-center rounded-full border border-white/70 bg-white/95 text-action shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] transition-transform duration-300 group-hover/play:scale-105 group-focus-visible/play:scale-105">
                    <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
                  </span>
                  {ended ? (
                    <span className="rounded-full bg-black/75 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                      Watch again
                    </span>
                  ) : null}
                </span>
              </button>
            ) : null}
          </div>
        </div>
        <figcaption className="mt-3.5 flex items-start gap-2.5 px-0.5">
          <span
            aria-hidden="true"
            className="mt-[0.55rem] inline-block size-1.5 shrink-0 rotate-45 bg-action"
          />
          <span className="font-serif text-[0.98rem] italic leading-snug text-paper/85">
            {video.note}
          </span>
        </figcaption>
      </figure>

      <div className={cn(reverse && "lg:order-1")}>
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-block size-2 rotate-45 bg-action shadow-[0_0_16px_var(--action)]"
          />
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">
            {video.meta}
          </p>
        </div>
        <h3 className="mt-4 max-w-xl text-balance font-serif text-[1.9rem] font-semibold leading-[1.08] tracking-[-0.02em] text-paper sm:text-4xl">
          {video.title}
        </h3>
        <div aria-hidden="true" className="gold-rule mt-6 h-px w-24" />
        <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/75 sm:text-[1.05rem]">
          {video.summary}
        </p>
        <ul className="mt-7 flex max-w-md flex-col gap-2.5 text-sm text-paper/85">
          {video.points.map((point) => (
            <li key={point} className="flex items-start gap-3 border-t border-paper/10 pt-2.5">
              <span
                aria-hidden="true"
                className="mt-1.5 inline-block size-1.5 shrink-0 rotate-45 bg-gold"
              />
              <span className="font-medium">{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

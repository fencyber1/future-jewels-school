import type { ReactNode } from "react";

import type { SchoolPhoto } from "@/lib/school-photos";
import { cn } from "@/lib/utils";

/**
 * A gallery-style photograph: matted print with a chamfered corner and a
 * serif caption set underneath instead of over the image.
 */
export function PhotoPlate({
  photo,
  caption,
  plate,
  aspect = "aspect-[4/3]",
  className,
  frameClassName,
  mat = true,
  priority = false,
  sizes,
  children,
}: {
  photo: SchoolPhoto;
  caption?: string;
  /** Small plate number or label shown before the caption. */
  plate?: string;
  /** Tailwind aspect-ratio class; defaults to 4:3. */
  aspect?: string;
  className?: string;
  frameClassName?: string;
  mat?: boolean;
  priority?: boolean;
  sizes?: string;
  /** Optional overlay content, positioned inside the mat/frame. */
  children?: ReactNode;
}) {
  const shownCaption = caption ?? photo.caption;

  return (
    <figure className={cn("group min-w-0", className)}>
      <div
        className={cn(
          "facet relative overflow-hidden",
          mat ? "photo-mat" : "border border-paper/12 bg-surface",
          frameClassName,
        )}
      >
        <div className={cn("relative overflow-hidden bg-night-2", aspect)}>
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            className={cn(
              "size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]",
              photo.position,
            )}
          />
        </div>
        {children}
      </div>
      {shownCaption ? (
        <figcaption className="mt-3.5 flex items-start gap-3 px-0.5">
          {plate ? (
            <span className="pt-0.5 font-serif text-xs italic leading-relaxed text-gold">
              {plate}
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="mt-[0.55rem] inline-block size-1.5 shrink-0 rotate-45 bg-action"
            />
          )}
          <span className="font-serif text-[0.98rem] italic leading-snug text-paper/85">
            {shownCaption}
          </span>
        </figcaption>
      ) : null}
    </figure>
  );
}

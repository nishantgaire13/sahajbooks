import Image from "next/image";

import { GridPattern } from "@/components/grid-pattern";
import { testimonials } from "@/lib/content";

type Entry = (typeof testimonials)[number];

/* Portraits supplied for a few of the stories. Anyone without one keeps the
   mono initials, so the wall reads as one system either way. */
const PHOTOS: Record<string, string> = {
  "James Whitfield": "/images/testimonials/james-whitfield.webp",
  "Sarah Pemberton": "/images/testimonials/sarah-pemberton.webp",
  "Mark Hussain": "/images/testimonials/mark-hussain.webp",
  "Tom Bradley": "/images/testimonials/tom-bradley.webp",
  "Priya Sharma": "/images/testimonials/priya-sharma.webp",
  "Daniel Foster": "/images/testimonials/daniel-foster.webp",
};

function Card({ entry, id }: { entry: Entry; id: string }) {
  const photo = PHOTOS[entry.name];

  return (
    <article className="tgrid__card">
      <span className="tgrid__tex" aria-hidden="true">
        <GridPattern
          id={`tgrid-pattern-${id}`}
          width={25}
          height={25}
          x={-12}
          y={4}
          strokeDasharray="3"
          className="tgrid__pattern"
        />
      </span>

      <span className="tgrid__avatar" aria-hidden="true">
        {photo ? (
          <Image
            src={photo}
            alt=""
            width={320}
            height={320}
            sizes="40px"
            loading="eager"
            className="tgrid__photo"
          />
        ) : (
          entry.initials
        )}
      </span>

      <div className="tgrid__body">
        <p className="tgrid__who">
          <b>{entry.name}</b>
          <em>{entry.role}</em>
        </p>
        <blockquote className="tgrid__quote">{entry.quote}</blockquote>
      </div>
    </article>
  );
}

/**
 * The testimonials wall: dashed cards on a faint grid, gliding slowly upward
 * on a loop. The set is rendered twice so the loop has no seam; hovering holds
 * it still so a quote can be read. Reduced motion shows one static set.
 */
export function TestimonialsGrid() {
  return (
    <div
      className="tgrid"
      role="region"
      aria-label="What UK clients say about SahajBooks"
    >
      <div className="tgrid__track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="tgrid__set"
            aria-hidden={copy === 1 || undefined}
          >
            {testimonials.map((entry, index) => (
              <Card key={entry.name} entry={entry} id={`${copy}-${index}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

import Image from "next/image";

type IllustrationProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Turn off the dark-mode plate when the artwork brings its own background. */
  wash?: boolean;
};

/**
 * Cut-out artwork sitting straight on the page. The light plate that keeps the
 * linework readable in dark mode is feathered on every edge, so the drawing
 * blends into the section instead of sitting inside a frame.
 */
export function Illustration({
  src,
  alt,
  width,
  height,
  sizes,
  priority,
  className,
  wash = true,
}: IllustrationProps) {
  return (
    <div className={className ? `art ${className}` : "art"}>
      {wash ? <span className="art__wash" aria-hidden="true" /> : null}
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="art__img"
      />
    </div>
  );
}

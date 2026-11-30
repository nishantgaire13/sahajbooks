import type { ReactNode } from "react";

/**
 * The 40px gradient rule that opens a major section, followed by the small
 * mono label. Geometry mirrors Infisical's section break: two hairlines, a
 * gradient tile that stops at the content edge and a label centred in the
 * remaining space.
 */
export function SectionBreak({ label }: { label: string }) {
  return (
    <div className="section-break">
      <span aria-hidden="true" className="section-break__tile" />
      <span
        aria-hidden="true"
        className="section-break__rule section-break__rule--top"
      />
      <span
        aria-hidden="true"
        className="section-break__rule section-break__rule--mid"
      />
      <div className="section-break__label-wrap">
        <div className="shell">
          <p className="section-break__label">
            <span aria-hidden="true" className="section-break__tick" />
            {label}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Centred heading in the blueprint frame. Dashed guides run out of the frame
 * to the page edges and down through the section padding, exactly like the
 * product heading on Infisical.
 */
export function FrameHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`frame frame--cross ${className}`}>
      <span aria-hidden="true" className="frame-cross frame-cross--tl" />
      <span aria-hidden="true" className="frame-cross frame-cross--tr" />
      <span aria-hidden="true" className="frame-cross frame-cross--bl" />
      <span aria-hidden="true" className="frame-cross frame-cross--br" />
      <span aria-hidden="true" className="frame-cross frame-cross--vl-top" />
      <span aria-hidden="true" className="frame-cross frame-cross--vl-bottom" />
      <span aria-hidden="true" className="frame-cross frame-cross--vr-top" />
      <span aria-hidden="true" className="frame-cross frame-cross--vr-bottom" />
      {children}
    </div>
  );
}

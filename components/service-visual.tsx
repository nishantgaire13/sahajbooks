import type { VisualKind } from "@/lib/content";
import { ServiceRecord } from "@/components/service-record";

/**
 * The service visuals are one illustrative filing record, re-captioned per
 * service, rather than seven different artefacts. Every home feature and every
 * service page therefore shows the same card at the same density.
 */
export function ServiceVisual({ kind }: { kind: VisualKind }) {
  return <ServiceRecord kind={kind} />;
}

import type { VisualKind } from "@/lib/content";
import { ServiceDashboard } from "@/components/service-dashboard";

/**
 * The service visuals are one product screenshot, re-captioned per service,
 * rather than seven different artefacts. Every row of the home page and every
 * service page therefore shows the same dashboard chrome at the same density.
 */
export function ServiceVisual({ kind }: { kind: VisualKind }) {
  return <ServiceDashboard kind={kind} />;
}

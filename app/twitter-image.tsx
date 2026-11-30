import { renderOgImage, ogSize } from "@/lib/og";

export const alt =
  "SahajBooks — UK payroll, bookkeeping, VAT and year-end accounts, filed on time.";
export const size = ogSize;
export const contentType = "image/png";

export default async function TwitterImage() {
  return renderOgImage();
}

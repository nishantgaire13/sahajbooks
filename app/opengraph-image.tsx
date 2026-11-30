import { renderOgImage, ogSize } from "@/lib/og";

export const alt =
  "SahajBooks — clean books, zero stress. UK accounting and compliance handled end to end.";
export const size = ogSize;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return renderOgImage();
}

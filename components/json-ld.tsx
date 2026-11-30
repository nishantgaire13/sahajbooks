import { headers } from "next/headers";

/**
 * Structured data. Rendered with the per-request CSP nonce so the block is
 * allowed under `script-src`. The payload is static site content, and `<` is
 * escaped so it can never terminate the script element early.
 */
export async function JsonLd({ data }: { data: object | object[] }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

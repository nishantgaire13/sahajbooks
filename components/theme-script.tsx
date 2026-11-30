import { headers } from "next/headers";

/**
 * Applies the stored theme before the first paint. Without this the page would
 * flash white for dark-mode visitors while React hydrates. The CSP nonce comes
 * from `proxy.ts`, so the inline script is allowed under `script-src`.
 */
export async function ThemeScript() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  const code = `(function(){try{var k="sahajbooks-theme";var s=localStorage.getItem(k);var d=window.matchMedia("(prefers-color-scheme: dark)").matches;var t=(s==="dark"||s==="light")?s:(d?"dark":"light");document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){}})();`;

  return <script nonce={nonce} dangerouslySetInnerHTML={{ __html: code }} />;
}

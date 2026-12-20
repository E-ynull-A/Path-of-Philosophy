/**
 * A page-relative asset as an absolute URL. Needed for url() inside CSS custom
 * properties: there a relative path would resolve against the stylesheet's
 * folder (/assets/…) instead of the page.
 */
export function absolute(path: string): string {
  try {
    return new URL(path, document.baseURI).href
  } catch {
    return path
  }
}

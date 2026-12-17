// Owner: phones get light pictures, desktop gets sharp ones. The browser picks a width from srcset; phone-sized widths
// (up to 1200, which covers a 3x phone at full width) are served at quality 50, wider ones at 85.
// shortcut: a desktop tile under 1200 px wide also gets 50; it is small on screen, upgrade to per-image quality if it shows.
export default function loader({ src, width }: { src: string; width: number; quality?: number }) {
  // next dev serves no /_next/image with a custom loader; the original file is fine locally
  if (process.env.NODE_ENV === "development") return `${src}?w=${width}`;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${width <= 1200 ? 50 : 85}`;
}

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// Self-hosted (SIL OFL 1.1, licences beside them): the Jumbo Flush V2 pair, Cormorant Garamond for titles, Montserrat for text.
const cormorant = localFont({ variable: "--font-cormorant", display: "swap", src: "./fonts/cormorant-garamond-latin-wght-normal.woff2", weight: "300 700" });
const montserrat = localFont({ variable: "--font-montserrat", display: "swap", src: "./fonts/montserrat-latin-wght-normal.woff2", weight: "300 700" });

export const metadata: Metadata = {
  title: { default: `${site.name} — ${site.descriptor}`, template: `%s · ${site.name}` },
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#010805", colorScheme: "dark", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(cormorant.variable, montserrat.variable)}>
      <body>{children}</body>
    </html>
  );
}

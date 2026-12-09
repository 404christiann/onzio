import type { Metadata, ResolvingMetadata, Viewport } from "next";
import { buildLayoutMetadata, viewport as sharedViewport } from "@/i18n/metadata";
import { TrackingProvider } from "@/components/tracking/tracking-provider";
import { barlowCondensed, geistMono, geistSans } from "@/lib/fonts";
import "../../globals.css";

export async function generateMetadata(_props: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  return buildLayoutMetadata("es", await parent);
}

export const viewport: Viewport = sharedViewport;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} ${barlowCondensed.variable}`}>
      <body>
        {children}
        <TrackingProvider />
      </body>
    </html>
  );
}

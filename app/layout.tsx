import type {Metadata} from "next";
import {IBM_Plex_Mono, Space_Grotesk} from "next/font/google";

import "@/app/globals.css";

import {PublicMetaPixel} from "@/components/public-meta-pixel";

import {getSiteSettings} from "@/lib/repositories/public-site";
import {getPublicSiteBaseUrl} from "@/lib/public-site-url";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap"
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap"
});

const publicSiteUrl = getPublicSiteBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(publicSiteUrl),
  title: "vvviruz",
  description:
    "Official vvviruz artist hub with music releases, artist info, and direct listening links."
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteSettings = await getSiteSettings();

  return (
    <html className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`} lang="en">
      <head>
        <PublicMetaPixel
          enabled={siteSettings.site_content.analytics.meta_pixel_enabled}
          pixelId={siteSettings.site_content.analytics.meta_pixel_id}
        />
      </head>
      <body className="bg-[#07080a] text-[#f5f3ee] antialiased">{children}</body>
    </html>
  );
}

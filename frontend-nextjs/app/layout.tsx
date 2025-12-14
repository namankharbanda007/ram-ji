import { Metadata, Viewport } from "next";
import Script from "next/script";
import NextTopLoader from "nextjs-toploader";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Organization, WithContext } from "schema-dts";
import {
    Baloo_2,
    Borel,
    Comic_Neue,
    Fredoka,
    Inter,
    Inter_Tight,
    Lora,
    Quicksand,
    Silkscreen,
} from "next/font/google";
import { Karla } from "next/font/google";

import "./globals.css";

import { Toaster } from "@/components/ui/toaster";
import { nvg8FontVariables } from "./(marketing)/fonts";

const karla = Karla({
    subsets: ["latin"],
    variable: "--font-karla",
});

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
});

const inter_tight = Inter_Tight({
    weight: ["500", "600", "700"],
    style: ["normal", "italic"],
    subsets: ["latin"],
    variable: "--font-inter-tight",
    display: "swap",
});

const baloo2 = Baloo_2({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-baloo2",
});

const comicNeue = Comic_Neue({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-comic-neue",
    weight: ["300", "400", "700"],
});

const quicksand = Quicksand({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-quicksand",
});

const fredoka = Fredoka({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-fredoka",
});

const lora = Lora({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-lora",
});

const borel = Borel({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-borel",
    weight: ["400"],
});

const silkscreen = Silkscreen({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-silkscreen",
    weight: ["400"],
});

const fonts = `${nvg8FontVariables} ${inter.variable} ${inter_tight.variable} ${baloo2.variable} ${comicNeue.variable} ${quicksand.variable} ${fredoka.variable} ${lora.variable} ${karla.variable} ${borel.variable} ${silkscreen.variable}`;

export const metadata: Metadata = {
    metadataBase: new URL("https://nvg8.io"),
    title: {
        default: "NVG8 — Navigate",
        template: "%s | NVG8",
    },
    applicationName: "NVG8",
    description:
        "Navigate is building the world’s largest decentralized data platform — earn from your data with Data Quest and meet your Navigator.",
    keywords: [
        "NVG8",
        "Navigate",
        "Data Quest",
        "decentralized data",
        "data ownership",
        "earn from your data",
        "Navigator",
    ],
    alternates: {
        canonical: "https://nvg8.io",
    },
    openGraph: {
        title: "NVG8 — Navigate",
        description:
            "Navigate is building the world’s largest decentralized data platform — earn from your data with Data Quest and meet your Navigator.",
        url: "https://nvg8.io",
        siteName: "NVG8",
        locale: "en_US",
        type: "website",
        images: [
            {
                url: "/images/nvg8/footer-chara-orig@lg.webp",
                width: 1200,
                height: 630,
                alt: "NVG8 — Navigate",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "NVG8 — Navigate",
        description:
            "Navigate is building the world’s largest decentralized data platform — earn from your data with Data Quest and meet your Navigator.",
        images: ["/images/nvg8/footer-chara-orig@lg.webp"],
    },
    robots: {
        index: true,
        follow: true,
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
};

const jsonLd: WithContext<Organization> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "NVG8",
    url: "https://nvg8.io",
    sameAs: [
        "https://docs.nvg8.io/",
        "https://discord.com/invite/nvg8",
        "https://x.com/navigate_ai",
        "https://warpcast.com/navigate",
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className={`h-full ${fonts}`} suppressHydrationWarning>
            <head>
                <link rel="canonical" href="https://nvg8.io" />
                <Script
                    id="organization-schema"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(jsonLd),
                    }}
                />
            </head>
            <body className="min-h-screen bg-nvg8-surface">
                <NextTopLoader showSpinner={false} color="#ff6d38" />
                {children}
                <Toaster />
                <GoogleAnalytics gaId="G-EG39G2DQ9L" />
            </body>
        </html>
    );
}

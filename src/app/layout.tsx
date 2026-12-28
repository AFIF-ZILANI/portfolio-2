import type { Metadata } from "next";
import { Manrope, Space_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL, SOCIAL_CARD } from "@/lib/site";

// Self-hosted at build time: no fonts.googleapis.com round-trip on first paint,
// and a size-adjusted fallback so swapping in the real face doesn't shift layout.
const spaceMono = Space_Mono({
    subsets: ["latin"],
    weight: ["400", "700"],
    style: ["normal", "italic"],
    display: "swap",
    variable: "--font-space-mono",
    // Admin only, so public pages shouldn't spend their first requests on it.
    preload: false,
});

// The public site reads in Manrope; Space Mono stays for the admin's terminal look.
const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_TITLE,
        template: "%s | Afif Zilani",
    },
    description: SITE_DESCRIPTION,
    authors: [{ name: "Afif Zilani", url: SITE_URL }],
    creator: "Afif Zilani",
    publisher: "Afif Zilani",
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
        },
    },
    alternates: {
        canonical: "/",
        types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
    },
    openGraph: {
        type: "profile",
        firstName: "Afif",
        lastName: "Zilani",
        username: "afifzilani",
        url: `${SITE_URL}/`,
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [SOCIAL_CARD],
        locale: "en_US",
        siteName: "Afif Zilani",
    },
    twitter: {
        card: "summary_large_image",
        site: "@afif_zilani",
        creator: "@afif_zilani",
        title: SITE_TITLE,
        description: SITE_DESCRIPTION,
        images: [SOCIAL_CARD],
    },
    verification: {
        google: "mf5qC5eIPTRicnBVnF9ENjPhDYSQOBsEeDrv4u6SFT8",
    },
    applicationName: "Afif Zilani",
    appleWebApp: {
        capable: true,
        title: "Afif Zilani",
        statusBarStyle: "black-translucent",
    },
    category: "business",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${spaceMono.variable} ${manrope.variable}`} suppressHydrationWarning>
            <head>
                <link rel="me" href="https://github.com/AFIF-ZILANI" />
                <link rel="me" href="https://www.linkedin.com/in/afifzilani" />
                <link rel="me" href="https://x.com/afif_zilani" />
                <link rel="me" href="https://bsky.app/profile/afif-zilani.bsky.social" />
                <link rel="me" href="https://instagram.com/afif.zilani" />
                <link rel="me" href="https://facebook.com/AFIF.ZILANI00" />
            </head>
            <body
                className={`antialiased overflow-x-hidden font-mono selection:bg-primary/30 min-h-screen bg-background text-foreground`}
            >
                <ThemeProvider
                    attribute="class"
                    defaultTheme="light"
                    enableSystem={false}
                    disableTransitionOnChange
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}

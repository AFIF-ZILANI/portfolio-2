/**
 * The one canonical origin for the site.
 *
 * Every canonical URL, schema @id, and sitemap entry must point at the host that
 * serves 200 without redirecting — otherwise ranking signals split across hosts.
 * Live: the apex (https://afifzilani.com) serves 200 and www 307-redirects to it,
 * so the apex is canonical and the default below matches it.
 *
 * If the canonical host ever changes, set NEXT_PUBLIC_SITE_URL to whichever host
 * serves 200 without redirecting and every one of those places follows. No
 * trailing slash.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://afifzilani.com").replace(
    /\/+$/,
    ""
);

/** Absolute URL for a site-relative path. */
export const abs = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * The portraits, served from this domain under a name that says who they show.
 *
 * One address per photo, used by the page, schema, sitemap and social tags alike:
 * image search ranks a URL, so the same photo under several splits its signals.
 * A portrait picked at /admin/site/profile replaces it on the page only.
 */
export const PORTRAIT = { path: "/afif-zilani.webp", width: 1122, height: 1402 };
export const ABOUT_PORTRAIT = {
    path: "/afif-zilani-naogaon-bangladesh.webp",
    width: 1254,
    height: 1254,
};

/** Page title and description, shared by the metadata and the ProfilePage schema. */
export const SITE_TITLE = "Afif Zilani — Businessman & Poultry Farmer, Naogaon";
export const SITE_DESCRIPTION =
    "Afif Zilani (Kazi Afif Zilani) is a businessman and poultry farmer from Naogaon, Bangladesh: General Manager of ZeroD Farms and Co-Founder of ZeroD.";

/** 1200x630 link-preview card. A route that sets its own openGraph must include it. */
export const SOCIAL_CARD = {
    url: abs("/og-afif-zilani.jpg"),
    width: 1200,
    height: 630,
    alt: "Afif Zilani, businessman and poultry farmer from Naogaon, Bangladesh",
    type: "image/jpeg",
};

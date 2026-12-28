import type { Metadata } from "next";
import { getPublishedPosts } from "@/lib/blog";
import { BlogIndex } from "@/components/blog/blog-index";
import { SITE_URL, SOCIAL_CARD } from "@/lib/site";

// Short window so scheduled posts appear without a deploy.
export const revalidate = 60;

const TITLE = "Journal: notes on farming and business";
const DESCRIPTION =
    "Afif Zilani writes about poultry farming, running a business in Naogaon, Bangladesh, and the software behind both.";

export async function generateMetadata(): Promise<Metadata> {
    const posts = await getPublishedPosts();
    return {
        title: TITLE,
        description: DESCRIPTION,
        alternates: { canonical: "/blogs" },
        // Nothing to read yet, nothing to index. Lifts itself with the first post.
        ...(posts.length === 0 ? { robots: { index: false, follow: true } } : {}),
        openGraph: {
            type: "website",
            url: `${SITE_URL}/blogs`,
            title: TITLE,
            description: DESCRIPTION,
            images: [SOCIAL_CARD],
        },
        twitter: {
            card: "summary_large_image",
            title: TITLE,
            description: DESCRIPTION,
            images: [SOCIAL_CARD],
        },
    };
}

export default async function BlogsPage() {
    const posts = await getPublishedPosts();

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Blog",
        "@id": `${SITE_URL}/blogs#blog`,
        url: `${SITE_URL}/blogs`,
        name: "Afif Zilani — Blog",
        author: { "@id": `${SITE_URL}/#person` },
        blogPost: posts.slice(0, 20).map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${SITE_URL}/blogs/${p.slug}`,
            datePublished: p.publishedAt?.toISOString(),
        })),
    };

    return (
        <>
            <main className="pt-36 pb-24">
                <div className="container mx-auto px-6 max-w-6xl space-y-12">
                    <header className="space-y-5 border-b border-border pb-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-ink">
                            Journal
                        </p>
                        <h1 className="font-extrabold text-5xl md:text-7xl leading-[0.98] tracking-[-0.045em]">
                            Notes from the farm
                            <br />
                            <span className="text-muted-foreground">and the keyboard.</span>
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl">
                            What I learn running ZeroD Farms, building software at ZeroD Agency, and
                            growing a group of companies from Naogaon.
                        </p>
                    </header>

                    <BlogIndex posts={posts} />
                </div>
            </main>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
        </>
    );
}

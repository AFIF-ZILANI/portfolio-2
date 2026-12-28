import { getSiteData } from "@/lib/site-content";
import { getPublishedPosts } from "@/lib/blog";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { Ventures } from "@/components/sections/ventures";
import { Contact } from "@/components/sections/contact";
import { ProfilePageSchema } from "@/components/PersonaSchema";
import { ScrollToHash } from "@/components/layout/scroll-to-hash";
import { LatestPosts } from "@/components/sections/latest-posts";
import { PinnedEvents } from "@/components/sections/pinned-events";
import { getPinnedEvents } from "@/lib/events";

// A server component now: content comes from the database and is edited at
// /admin/site/*. Saving there calls revalidatePath("/"), so this window is only
// a backstop.
export const revalidate = 60;

export default async function Home() {
    const [data, posts, events] = await Promise.all([
        getSiteData(),
        getPublishedPosts(),
        getPinnedEvents(4),
    ]);

    return (
        <main className="flex flex-col">
            <ScrollToHash />
            <Hero data={data} hasPosts={posts.length > 0} />
            <Ventures experiences={data.experiences} />
            <About data={data} />
            <Skills skills={data.skills} />
            <PinnedEvents events={events} />
            <LatestPosts posts={posts.slice(0, 3)} />
            <Contact heading={data.contact.heading} />
            <ProfilePageSchema />
        </main>
    );
}

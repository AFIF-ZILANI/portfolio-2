import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import PersonSchema from "@/components/PersonaSchema";
import { getSiteData } from "@/lib/site-content";
import { prisma } from "@/lib/prisma";
import { publishedWhere } from "@/lib/blog";
import { publishedEventWhere } from "@/lib/events";

/**
 * Chrome for the public site. Lives here rather than the root layout so that
 * /admin and /signin don't inherit the portfolio navbar, footer, and Person schema.
 * Pages own their own <main>.
 */
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
    const [{ name, socialLinks }, posts, events] = await Promise.all([
        getSiteData(),
        prisma.post.count({ where: publishedWhere() }),
        prisma.event.count({ where: publishedEventWhere() }),
    ]);
    // Journal and Events are linked only once they have something to read.
    const pages = [
        ...(posts > 0 ? [{ href: "/blogs", label: "Journal" }] : []),
        ...(events > 0 ? [{ href: "/events", label: "Events" }] : []),
    ];

    return (
        // The root body is mono for the admin; the public site reads in the sans.
        // .site-root also switches globals.css to the navy & gold palette.
        <div className="site-root font-sans">
            <Navbar pages={pages} />
            <PersonSchema />
            {children}
            <Footer name={name} socialLinks={socialLinks} pages={pages} />
        </div>
    );
}

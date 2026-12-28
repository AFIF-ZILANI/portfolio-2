import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: SITE_TITLE,
        short_name: "Afif Zilani",
        description: SITE_DESCRIPTION,
        start_url: "/",
        display: "standalone",
        background_color: "#F7F6F3",
        theme_color: "#14213D",
        icons: [
            {
                src: "/icon-512.png",
                sizes: "512x512",
                type: "image/png",
                purpose: "any",
            },
        ],
    };
}

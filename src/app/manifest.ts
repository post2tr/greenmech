import type { MetadataRoute } from "next";
import { SITE_DESC, SITE_NAME } from "@/data/siteData";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "GreenMech",
    description: SITE_DESC,
    start_url: "/",
    display: "standalone",
    background_color: "#05080D",
    theme_color: "#05080D",
    icons: [
      {
        src: "/greenmech-logo-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}

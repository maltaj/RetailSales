import type { MetadataRoute } from "next";

/** Lets shoppers add the site to their home screen like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cape Deals",
    short_name: "Cape Deals",
    description: "Compare Cape Town specials in one search.",
    start_url: "/",
    display: "standalone",
    background_color: "#F2F5F7",
    theme_color: "#F2F5F7",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

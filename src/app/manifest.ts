import type { MetadataRoute } from "next";

/** Lets shoppers add the site to their home screen like an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Cape Deals",
    short_name: "Cape Deals",
    description: "Compare Cape Town specials in one search.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f7fb",
    theme_color: "#0a2f6b",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

import type { MetadataRoute } from "next";
import { INSTITUTE } from "@/data/institute";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${INSTITUTE.brandTitle} (${INSTITUTE.brandSubtitle})`,
    short_name: "Siddhartha Institute",
    description:
      "ISO 9001:2026 Certified & Udyam Registered offline English coaching in Subhash Pally, Falakata, Alipurduar.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0f2b5b",
    icons: [
      {
        src: "/icon.png",
        sizes: "256x256",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}

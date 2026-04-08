import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Apex Drive Academy",
    short_name: "ApexDrive",
    description: "Advanced driving school management and student tracking platform.",
    start_url: "/",
    display: "standalone",
    background_color: "#0E1631",
    theme_color: "#0E1631",
    icons: [
      {
        src: "/logo.png",
        sizes: "any",
        type: "image/png",
      },
    ],
  };
}

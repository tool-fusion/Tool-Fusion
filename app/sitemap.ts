import { tools } from "@/data/tools";

export default function sitemap() {
  const toolPages = tools.map((tool) => ({
    url: `https://toolfusion.app/tools/${tool.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: "https://toolfusion.app",
      lastModified: new Date(),
    },
    {
      url: "https://toolfusion.app/tools",
      lastModified: new Date(),
    },
    ...toolPages,
  ];
}
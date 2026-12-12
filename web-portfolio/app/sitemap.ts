import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";

const SITE_URL = "https://michaelwiryaseputra.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE_URL}/michael-wiryaseputra.jpg`,
        `${SITE_URL}/michael-wiryaseputra-portrait.jpg`,
        `${SITE_URL}/michael-wiryaseputra-formal.jpg`,
      ],
    },
    {
      url: `${SITE_URL}/pelatihan-ai-perusahaan`,
      lastModified: new Date("2026-11-02"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/corporate-ai-training`,
      lastModified: new Date("2026-11-11"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

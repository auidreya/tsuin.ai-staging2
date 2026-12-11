import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: "2026-08-15", changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/pricing`,lastModified: "2026-08-15", changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/manifesto`, lastModified: "2026-08-15", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/research`, lastModified: "2026-12-09", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/blog`, lastModified: "2026-12-11", changeFrequency: "weekly", priority: 0.7 },
    {
      url: `${SITE_URL}/blog/rlpf-reinforcement-learning-from-personal-feedback`,
      lastModified: "2026-12-11",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog/my-ai-twin-learned-my-voice`,
      lastModified: "2026-11-03",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/tsuin-closed-beta-feels-like-chatgpt-3-5`,
      lastModified: "2026-10-26",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/day-2-training-my-ai-twin`,
      lastModified: "2026-10-23",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/day-1-with-my-ai-twin`,
      lastModified: "2026-10-21",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog/sunway-ilabs-cradle-deep-tech-ventures-lab`,
      lastModified: "2026-10-23",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    { url: `${SITE_URL}/about`, lastModified: "2026-08-15", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/culture`, lastModified: "2026-09-03", changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/privacy`, lastModified: "2026-10-08", changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: "2026-10-08", changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/support`, lastModified: "2026-10-08", changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, lastModified: "2026-10-08", changeFrequency: "monthly", priority: 0.5 },
  ];
}

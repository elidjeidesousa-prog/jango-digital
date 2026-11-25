import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://jangodigital.ao";
  const now = new Date();

  const publicRoutes = [
    "",
    "/catalog",
    "/courses",
    "/terms",
    "/privacy",
    "/refund-policy",
    "/delivery-policy",
    "/faq",
    "/how-to-buy",
    "/payment-methods",
  ];

  return publicRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));
}

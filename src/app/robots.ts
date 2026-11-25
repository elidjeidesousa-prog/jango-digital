import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://jangodigital.ao";

  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/catalog", "/courses", "/terms", "/privacy", "/faq", "/how-to-buy", "/payment-methods", "/refund-policy", "/delivery-policy"],
      disallow: ["/admin/", "/customer/", "/checkout/", "/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

/**
 * Global site configuration
 * Central source of truth for business contact details, routing, and brand metadata.
 */

/**
 * Resolves the primary canonical site base URL from environment variables.
 * Automatically adapts between custom production domain, Vercel preview, and local fallback.
 */
export function getBaseUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_BRANCH_URL) {
    return `https://${process.env.VERCEL_BRANCH_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  if (process.env.RENDER_EXTERNAL_URL) {
    return process.env.RENDER_EXTERNAL_URL.replace(/\/+$/, "");
  }
  const port = process.env.PORT || 3000;
  return `http://localhost:${port}`;
}

/**
 * Formats meta descriptions for social sharing preview cards (OpenGraph & Twitter),
 * ensuring they stay comfortably under the 125-character mobile truncation threshold.
 */
export function formatSocialDescription(
  description: string,
  maxLength: number = 120
): string {
  if (!description || description.length <= maxLength) {
    return description;
  }
  const truncated = description.slice(0, maxLength);
  const lastSpace = truncated.lastIndexOf(" ");
  if (lastSpace > 60) {
    return `${truncated.slice(0, lastSpace)}...`;
  }
  return `${truncated}...`;
}

export const siteConfig = {
  // Brand identity
  name: "Art Visual",
  tagline: "Commercial Video Production & Brand Films",
  description:
    "A premier commercial video production company crafting high-impact brand films, product videography, commercial ads, and social content for ambitious brands.",
  url: getBaseUrl(),

  // Business contact details (fallback when Sanity Site Settings is not yet populated)
  contact: {
    email: "hello@artvisual.com",
    phone: "+91 91509 61086",
    phoneRaw: "+919150961086",
    location: "Chennai, India",
    locationDetail: "Chennai & on location worldwide",
    copyrightYear: 2026,
    copyrightText: "© 2026 Art Visual. All Rights Reserved.",
  },

  // WhatsApp configuration
  whatsapp: {
    phoneNumber: "919150961086",
    templates: {
      default:
        "Hi Art Visual team! I visited your website and would like to discuss a video production project.",
    },
  },

  // Primary navigation links
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/work" },
    { label: "Contact Us", href: "/contact" },
  ],

  // Social media links
  socials: [
    { name: "Instagram", url: "https://instagram.com", handle: "@artvisual" },
    { name: "Facebook", url: "https://facebook.com", handle: "artvisual" },
    { name: "Twitter", url: "https://x.com", handle: "@artvisual" },
    { name: "YouTube", url: "https://youtube.com", handle: "@artvisualfilms" },
  ],

  // Core service disciplines
  servicesList: [
    { title: "Brand Video Production", slug: "brand-video-production" },
    { title: "Corporate Video Production", slug: "corporate-video-production" },
    { title: "Product Videography", slug: "product-videography" },
    {
      title: "Social Media Video Content",
      slug: "social-media-video-content",
    },
    {
      title: "Promotional & Advertising Videos",
      slug: "promotional-advertising-videos",
    },
    {
      title: "Commercial Video Production",
      slug: "commercial-video-production",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

import React from "react";
import type { Metadata } from "next";
import { ContactHeroSection } from "@/components/sections/contact/ContactHeroSection";
import { ContactInquirySection } from "@/components/sections/contact/ContactInquirySection";
import { WhyChooseUsSection } from "@/components/sections/home/WhyChooseUsSection";
import { CTABannerSection } from "@/components/sections/home/CTABannerSection";
import { BreadcrumbJsonLd } from "@/components/seo";
import { sanityFetch } from "@/sanity/lib/fetch";
import { CONTACT_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import { siteConfig, formatSocialDescription } from "@/config/site";
import { CONTACT_HERO_DEFAULTS } from "@/components/sections/contact/ContactHeroSection/constants";
import { CONTACT_INQUIRY_DEFAULTS } from "@/components/sections/contact/ContactInquirySection/constants";
import styles from "./ContactPage.module.css";

/**
 * Dynamic SEO metadata for the Contact page.
 * Synchronizes with Sanity Contact Page data and Site Settings.
 */
export async function generateMetadata(): Promise<Metadata> {
  const [contactData, siteSettings] = await Promise.all([
    sanityFetch<ContactPageCmsData | null>({
      query: CONTACT_PAGE_QUERY,
      fallback: null,
      tags: ["contactPage"],
    }),
    sanityFetch<{
      brandName?: string;
      metaKeywords?: string[];
      ogImageUrl?: string;
    } | null>({
      query: SITE_SETTINGS_QUERY,
      fallback: null,
      tags: ["siteSettings", "contactPage"],
    }),
  ]);

  const rawBrand = siteSettings?.brandName || siteConfig.name;
  const brandName = rawBrand.toLowerCase() === "art visual" ? "Art Visual" : rawBrand;
  const pageTitle = contactData?.seoTitle || "Contact Us";
  const fullTitle = `${pageTitle} | ${brandName}`;

  const description =
    contactData?.seoDescription ||
    contactData?.heroSubtitle ||
    "Have a creative idea or a project in mind? Let's connect and bring your vision to life through powerful visual storytelling.";

  const contactKeywords = [
    ...(contactData?.seoKeywords || []),
    "contact video production company",
    "hire commercial video agency",
    "video production quote Chennai",
    "commercial film production inquiry",
    "brand film estimate",
    "hire videographer Chennai",
    "video production consultation",
    "video agency contact details",
    ...(siteSettings?.metaKeywords || []),
  ];

  const ogImageUrl = contactData?.ogImageUrl || siteSettings?.ogImageUrl || "/opengraph-image";
  const socialDescription = formatSocialDescription(description);

  return {
    title: pageTitle,
    description,
    keywords: Array.from(new Set(contactKeywords)),
    alternates: {
      canonical: "/contact",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "/contact",
      siteName: brandName,
      title: fullTitle,
      description: socialDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `Contact ${brandName} Video Production Studio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: socialDescription,
      images: [ogImageUrl],
    },
  };
}

interface ContactPageCmsData {
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  ogImageUrl?: string;
  ogImageAlt?: string;
  heroHeadlineLine1Prefix?: string;
  heroHeadlineLine1Highlight?: string;
  heroHeadlineLine2?: string;
  heroSubtitle?: string;
  inquiryBadge?: string;
  inquiryHeadline?: string;
  formTitle?: string;
  submitButtonLabel?: string;
  serviceOptions?: Array<{ value: string; label: string }>;
}

interface ContactSiteSettingsData {
  contactEmail?: string;
  contactPhone?: string;
  whatsappNumber?: string;
  location?: string;
  locationUrl?: string;
}

function buildEmbedUrl(query: string, zoom = 14): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
}

function extractMapQueryFromUrl(rawUrl: string): string | null {
  const coordsMatch = rawUrl.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
  if (coordsMatch) {
    return `${coordsMatch[1]},${coordsMatch[2]}`;
  }

  const placeMatch = rawUrl.match(/\/maps\/place\/([^/?#]+)/i);
  if (placeMatch) {
    return decodeURIComponent(placeMatch[1].replace(/\+/g, " "));
  }

  try {
    const parsed = new URL(rawUrl);
    const qParam = parsed.searchParams.get("q") || parsed.searchParams.get("query");
    if (qParam) {
      return qParam;
    }
  } catch {
    return null;
  }

  return null;
}

const ALLOWED_MAP_HOSTS = new Set([
  "maps.app.goo.gl",
  "goo.gl",
  "maps.google.com",
  "www.google.com",
  "google.com",
]);

function isAllowedGoogleMapsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" && ALLOWED_MAP_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

async function resolveMapEmbedUrl(
  locationUrl?: string,
  locationText?: string
): Promise<string> {
  const fallbackQuery = locationText?.trim() || "Chennai, India";

  if (!locationUrl || !isAllowedGoogleMapsUrl(locationUrl)) {
    return buildEmbedUrl(fallbackQuery, 14);
  }

  try {
    const parsed = new URL(locationUrl);
    if (
      (parsed.hostname === "www.google.com" || parsed.hostname === "maps.google.com") &&
      parsed.pathname.startsWith("/maps/embed")
    ) {
      return locationUrl;
    }
  } catch {
    return buildEmbedUrl(fallbackQuery, 14);
  }

  const directQuery = extractMapQueryFromUrl(locationUrl);
  if (directQuery) {
    return buildEmbedUrl(directQuery, 15);
  }

  try {
    const response = await fetch(locationUrl, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 3600 },
    });
    if (isAllowedGoogleMapsUrl(response.url)) {
      const resolvedQuery = extractMapQueryFromUrl(response.url);
      if (resolvedQuery) {
        return buildEmbedUrl(resolvedQuery, 15);
      }
    }
  } catch {
    // Fall back to display location text if short-link resolution fails
  }

  return buildEmbedUrl(fallbackQuery, 14);
}

export const revalidate = 10;

export default async function ContactPage() {
  const [contactData, siteSettings] = await Promise.all([
    sanityFetch<ContactPageCmsData | null>({
      query: CONTACT_PAGE_QUERY,
      fallback: null,
      tags: ["contactPage"],
    }),
    sanityFetch<ContactSiteSettingsData | null>({
      query: SITE_SETTINGS_QUERY,
      fallback: null,
      tags: ["siteSettings", "layout"],
    }),
  ]);

  const heroData = contactData
    ? {
        headline: {
          line1Prefix:
            contactData.heroHeadlineLine1Prefix ||
            CONTACT_HERO_DEFAULTS.headline.line1Prefix,
          line1Highlight:
            contactData.heroHeadlineLine1Highlight ||
            CONTACT_HERO_DEFAULTS.headline.line1Highlight,
          line2:
            contactData.heroHeadlineLine2 ||
            CONTACT_HERO_DEFAULTS.headline.line2,
        },
        subtitle: contactData.heroSubtitle || CONTACT_HERO_DEFAULTS.subtitle,
      }
    : undefined;

  const contactEmail =
    siteSettings?.contactEmail || CONTACT_INQUIRY_DEFAULTS.contactItems[0].value;
  const contactPhone =
    siteSettings?.contactPhone || CONTACT_INQUIRY_DEFAULTS.contactItems[1].value;
  const contactLocation =
    siteSettings?.location || CONTACT_INQUIRY_DEFAULTS.contactItems[2].value;
  const mapEmbedUrl = await resolveMapEmbedUrl(
    siteSettings?.locationUrl,
    contactLocation
  );

  const inquiryData =
    contactData || siteSettings
      ? {
          badgeText:
            contactData?.inquiryBadge || CONTACT_INQUIRY_DEFAULTS.badgeText,
          headline:
            contactData?.inquiryHeadline || CONTACT_INQUIRY_DEFAULTS.headline,
          formTitle:
            contactData?.formTitle || CONTACT_INQUIRY_DEFAULTS.formTitle,
          submitLabel:
            contactData?.submitButtonLabel ||
            CONTACT_INQUIRY_DEFAULTS.submitLabel,
          serviceOptions:
            contactData?.serviceOptions && contactData.serviceOptions.length > 0
              ? contactData.serviceOptions
              : CONTACT_INQUIRY_DEFAULTS.serviceOptions,
          mapEmbedUrl,
          mapTitle: `${contactLocation} — Studio Location Map`,
          whatsappNumber: siteSettings?.whatsappNumber,
          contactItems: [
            {
              ...CONTACT_INQUIRY_DEFAULTS.contactItems[0],
              value: contactEmail,
              href: contactEmail
                ? `mailto:${contactEmail}`
                : CONTACT_INQUIRY_DEFAULTS.contactItems[0].href,
            },
            {
              ...CONTACT_INQUIRY_DEFAULTS.contactItems[1],
              value: contactPhone,
              href: contactPhone
                ? `tel:${contactPhone.replace(/[^\d+]/g, "")}`
                : CONTACT_INQUIRY_DEFAULTS.contactItems[1].href,
            },
            {
              ...CONTACT_INQUIRY_DEFAULTS.contactItems[2],
              value: contactLocation,
              href: siteSettings?.locationUrl || CONTACT_INQUIRY_DEFAULTS.contactItems[2].href,
            },
          ],
        }
      : undefined;

  return (
    <div className={styles.contactPage}>
      <BreadcrumbJsonLd items={[{ name: "Contact Us", path: "/contact" }]} />
      {/* Hero Header */}
      <ContactHeroSection data={heroData} />

      {/* Contact Details & Inquiry Form */}
      <ContactInquirySection data={inquiryData} />

      {/* Why Choose Us Trust Factors */}
      <WhyChooseUsSection />

      {/* Call To Action Banner */}
      <CTABannerSection
        className={styles.ctaBanner}
        data={{
          headline: {
            text: "Have a Story to Tell? Let's Create It.",
            line1: "Have a Story to Tell?",
            line2: "Let's Create It.",
          },
        }}
      />
    </div>
  );
}

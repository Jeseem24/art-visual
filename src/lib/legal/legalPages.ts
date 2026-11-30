import type { Metadata } from "next";
import type { PortableTextProps } from "next-sanity";
import { siteConfig, formatSocialDescription } from "@/config/site";
import { sanityFetch } from "@/sanity/lib/fetch";
import { LEGAL_PAGE_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export type LegalSlug = "privacy" | "terms";

export type PortableTextValue = PortableTextProps["value"];

export interface LegalContactInfo {
  brandName: string;
  email: string;
  phone: string;
  location: string;
  locationUrl?: string;
}

export interface LegalPageData {
  _id?: string;
  title: string;
  slug: LegalSlug;
  badgeText?: string;
  subtitle?: string;
  lastUpdated?: string;
  body: PortableTextValue;
  contact: LegalContactInfo;
}

interface SiteSettingsContactResult {
  brandName?: string;
  contactEmail?: string;
  contactPhone?: string;
  location?: string;
  locationUrl?: string;
  ogImageUrl?: string;
}

type BlockStyle = "normal" | "h2" | "h3" | "h4" | "blockquote";

function textBlock(
  key: string,
  text: string,
  style: BlockStyle = "normal"
) {
  return {
    _type: "block",
    _key: key,
    style,
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: `${key}-span`,
        text,
        marks: [],
      },
    ],
  };
}

function listBlock(
  key: string,
  text: string,
  listItem: "bullet" | "number" = "bullet"
) {
  return {
    _type: "block",
    _key: key,
    style: "normal",
    listItem,
    level: 1,
    markDefs: [],
    children: [
      {
        _type: "span",
        _key: `${key}-span`,
        text,
        marks: [],
      },
    ],
  };
}

export function buildPrivacyPolicyBlocks(brandName: string): PortableTextValue {
  return [
    textBlock("pp-h1", "1. Overview", "h2"),
    textBlock(
      "pp-p1",
      `${brandName} ("we", "our", or "us") respects your privacy and is committed to protecting the personal information you share when visiting our website or contacting us regarding video production services.`
    ),
    textBlock("pp-h2", "2. Information We Collect", "h2"),
    textBlock(
      "pp-p2",
      "When you browse our website or submit a project inquiry, we may collect:"
    ),
    listBlock(
      "pp-l1",
      "Contact & Inquiry Information: Your name, company name, email address, phone number, and project details submitted through our contact forms, email, phone, or WhatsApp."
    ),
    listBlock(
      "pp-l2",
      "Technical & Usage Data: Standard browser, device, IP address, and page interaction metrics used to maintain website performance, security, and reliability."
    ),
    listBlock(
      "pp-l3",
      "Client Production Assets: Scripts, creative briefs, brand guidelines, and media files shared with us for project scoping or production."
    ),
    textBlock("pp-h2b", "3. Cookies & Analytics", "h2"),
    textBlock(
      "pp-p2b",
      "Our website may use cookies and similar technologies to support website functionality, analyse visitor interactions, and improve performance. Users may manage their cookie preferences through their browser settings."
    ),
    textBlock("pp-h3", "4. How We Use Your Information", "h2"),
    listBlock(
      "pp-l4",
      "Responding to inquiries, preparing production proposals, and managing client projects."
    ),
    listBlock(
      "pp-l5",
      "Communicating project schedules, deliverables, and support updates."
    ),
    listBlock(
      "pp-l6",
      "Operating, securing, and improving our website and portfolio showcase."
    ),
    textBlock("pp-h4", "5. Data Sharing, Third-Party Services & Confidentiality", "h2"),
    textBlock(
      "pp-p4",
      "We do not sell or rent your personal information. We only share data with trusted infrastructure, content management, and communication providers strictly as needed to operate our website and deliver requested services, or where required by law."
    ),
    textBlock(
      "pp-p4b",
      "Client-provided materials, including scripts, raw footage, creative briefs, and brand assets, are handled confidentially and used for agreed project purposes. Their public disclosure or use in promotional materials is subject to the applicable client agreement or authorization."
    ),
    textBlock("pp-h5", "6. Data Retention & Security", "h2"),
    textBlock(
      "pp-p5",
      "We retain inquiry records and project communications only for as long as necessary to fulfill the purposes outlined in this policy, manage ongoing client relationships, and satisfy legal or accounting obligations. We apply reasonable technical and organizational safeguards to protect your data."
    ),
    textBlock("pp-h6", "7. Your Rights", "h2"),
    textBlock(
      "pp-p6",
      "Depending on applicable law, you may request access to, correction of, or deletion of your personal information, withdraw your consent where processing is based on consent, or raise concerns regarding the handling of your personal data. You may exercise these rights by contacting us using the details provided below."
    ),
    textBlock("pp-h7", "8. Updates to This Policy", "h2"),
    textBlock(
      "pp-p7",
      "We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Any updates will be posted on this page with a revised Last Updated date."
    ),
  ];
}

export function buildTermsBlocks(brandName: string): PortableTextValue {
  return [
    textBlock("tc-h1", "1. Acceptance of Terms", "h2"),
    textBlock(
      "tc-p1",
      `By accessing or using this website operated by ${brandName}, you agree to be bound by these Terms & Conditions and all applicable laws. If you do not agree with these terms, please discontinue use of the website.`
    ),
    textBlock("tc-h2", "2. Services & Project Agreements", "h2"),
    textBlock(
      "tc-p2",
      "Service descriptions, showreels, and portfolio examples presented on this website are for general informational purposes. All commercial video production engagements are governed by a separate written proposal, Statement of Work (SOW), or production agreement specifying scope, deliverables, timelines, fees, and revision rounds."
    ),
    textBlock(
      "tc-p2b",
      "In the event of any inconsistency between these website terms and a signed client agreement, the signed agreement shall prevail in relation to the relevant production engagement, subject to applicable law."
    ),
    textBlock("tc-h3", "3. Intellectual Property & Portfolio Rights", "h2"),
    listBlock(
      "tc-l1",
      `Website Content: All trademarks, logos, showreels, videos, graphics, copy, and code on this website are owned by or licensed to ${brandName} and may not be copied, redistributed, or used commercially without prior written consent.`
    ),
    listBlock(
      "tc-l2",
      "Client Deliverables: Ownership and licensing of final deliverables, third-party stock/music assets, and raw project files are governed by the applicable client agreement and full payment of agreed fees."
    ),
    listBlock(
      "tc-l3",
      `Portfolio Showcase: Subject to applicable client agreements, confidentiality obligations, and necessary permissions, ${brandName} may showcase completed work in its portfolio, website, showreels, and promotional materials.`
    ),
    textBlock("tc-h4", "4. Acceptable Website Use", "h2"),
    textBlock(
      "tc-p4",
      "You agree not to misuse this website, attempt unauthorized access to its systems, scrape or download media assets without permission, or use the site for any unlawful activity."
    ),
    textBlock("tc-h5", "5. Limitation of Liability", "h2"),
    textBlock(
      "tc-p5",
      `This website and its content are provided on an "as is" and "as available" basis. To the fullest extent permitted by law, ${brandName} disclaims warranties of any kind regarding uninterrupted availability and shall not be liable for any indirect, incidental, or consequential damages arising from your use of the website. Nothing in these Terms & Conditions excludes or limits any liability or statutory rights that cannot lawfully be excluded or limited under applicable law.`
    ),
    textBlock("tc-h6", "6. Governing Law", "h2"),
    textBlock(
      "tc-p6",
      "These Terms & Conditions are governed by the laws of India. Subject to applicable statutory rights and jurisdictional requirements, disputes arising out of or relating to the use of this website shall be subject to the jurisdiction of competent courts in Chennai, Tamil Nadu, India, unless otherwise specified in a written client agreement."
    ),
    textBlock("tc-h7", "7. Changes to Terms", "h2"),
    textBlock(
      "tc-p7",
      `${brandName} may revise these Terms & Conditions at any time by updating this page. Continued use of the website after changes are posted constitutes acceptance of the updated terms.`
    ),
  ];
}

function resolveContactInfo(
  siteSettings: SiteSettingsContactResult | null
): LegalContactInfo {
  const rawBrand = siteSettings?.brandName || siteConfig.name;
  const brandName =
    rawBrand.toLowerCase() === "art visual" ? "Art Visual" : rawBrand;

  return {
    brandName,
    email: siteSettings?.contactEmail || siteConfig.contact.email,
    phone: siteSettings?.contactPhone || siteConfig.contact.phone,
    location: siteSettings?.location || siteConfig.contact.location,
    locationUrl: siteSettings?.locationUrl || undefined,
  };
}

export async function fetchLegalPageData(
  slug: LegalSlug
): Promise<LegalPageData> {
  const [cmsData, siteSettings] = await Promise.all([
    sanityFetch<Partial<Omit<LegalPageData, "contact">> | null>({
      query: LEGAL_PAGE_QUERY,
      params: { slug },
      fallback: null,
      tags: ["legalPage", `legalPage:${slug}`],
    }),
    sanityFetch<SiteSettingsContactResult | null>({
      query: SITE_SETTINGS_QUERY,
      fallback: null,
      tags: ["siteSettings", "legalPage"],
    }),
  ]);

  const contact = resolveContactInfo(siteSettings);
  const isPrivacy = slug === "privacy";

  const defaultTitle = isPrivacy ? "Privacy Policy" : "Terms & Conditions";
  const defaultSubtitle = isPrivacy
    ? `How ${contact.brandName} collects, uses, and safeguards information shared through our website and production inquiries.`
    : `Terms governing the use of the ${contact.brandName} website and general engagement of our video production services.`;
  const defaultBody = isPrivacy
    ? buildPrivacyPolicyBlocks(contact.brandName)
    : buildTermsBlocks(contact.brandName);

  return {
    _id: cmsData?._id,
    slug,
    title: cmsData?.title || defaultTitle,
    badgeText: cmsData ? cmsData.badgeText?.trim() || undefined : undefined,
    subtitle: cmsData?.subtitle || defaultSubtitle,
    lastUpdated: cmsData?.lastUpdated || "2026-11-30",
    body:
      Array.isArray(cmsData?.body) && cmsData.body.length > 0
        ? cmsData.body
        : defaultBody,
    contact,
  };
}

export async function buildLegalPageMetadata(slug: LegalSlug): Promise<Metadata> {
  const [legalData, siteSettings] = await Promise.all([
    fetchLegalPageData(slug),
    sanityFetch<SiteSettingsContactResult | null>({
      query: SITE_SETTINGS_QUERY,
      fallback: null,
      tags: ["siteSettings", "legalPage"],
    }),
  ]);

  const brandName = legalData.contact.brandName;
  const pageTitle = legalData.title;
  const fullTitle = `${pageTitle} | ${brandName}`;
  const description =
    legalData.subtitle || `${legalData.title} for ${brandName}.`;
  const canonicalPath = `/${slug}`;
  const ogImageUrl = siteSettings?.ogImageUrl || "/opengraph-image";
  const socialDescription = formatSocialDescription(description);

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonicalPath,
      siteName: brandName,
      title: fullTitle,
      description: socialDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${pageTitle} — ${brandName}`,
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

/**
 * Footer data and navigation definitions
 */

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterContactItem {
  label: string;
  value?: string;
  href: string;
}

export interface FooterSocialItem {
  id: string;
  name: string;
  href: string;
}

export const FOOTER_DATA = {
  brandName: "Art Visual",
  brandDescription:
    "We bring ideas to life through creative storytelling and impactful video production that helps brands connect with their audience.",
  
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/work" },
    { label: "Contact Us", href: "/contact" },
  ] as FooterLinkItem[],

  servicesList: [
    { label: "Brand Video Production", href: "/services/brand-video-production" },
    { label: "Corporate Video Production", href: "/services/corporate-video-production" },
    { label: "Product Videography", href: "/services/product-videography" },
    { label: "Social Media Video Content", href: "/services/social-media-video-content" },
    { label: "Promotional & Advertising Videos", href: "/services/promotional-advertising-videos" },
    { label: "Commercial Video Production", href: "/services/commercial-video-production" },
  ] as FooterLinkItem[],

  contactItems: [
    { label: "Email Address", value: "hello@artvisual.com", href: "mailto:hello@artvisual.com" },
    { label: "Phone Number", value: "+91 91509 61086", href: "tel:+919150961086" },
    { label: "Location", value: "Chennai, India", href: "" },
    { label: "WhatsApp", value: "+91 91509 61086", href: "https://wa.me/919150961086" },
  ] as FooterContactItem[],

  socialLinks: [
    {
      id: "instagram",
      name: "Instagram",
      href: "https://instagram.com",
    },
    {
      id: "facebook",
      name: "Facebook",
      href: "https://facebook.com",
    },
    {
      id: "twitter",
      name: "Twitter",
      href: "https://x.com",
    },
    {
      id: "youtube",
      name: "YouTube",
      href: "https://youtube.com",
    },
  ] as FooterSocialItem[],

  copyright: "© 2026 Company Name. All Rights Reserved.",
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
} as const;

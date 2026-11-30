const TYPE_PATH_MAP: Record<string, string> = {
  homePage: "/",
  aboutPage: "/about",
  servicesPage: "/services",
  serviceItem: "/services",
  workPage: "/work",
  featuredWork: "/work",
  contactPage: "/contact",
  legalPage: "/privacy",
  navbarSettings: "/",
  ctaBanner: "/",
  siteSettings: "/",
  testimonial: "/",
  faqItem: "/",
};

export function resolveDocumentPath(docType: string, slug?: string): string {
  let path = TYPE_PATH_MAP[docType] || "/";
  if (docType === "serviceItem" && slug) {
    path = `/services/${slug}`;
  } else if (docType === "featuredWork" && slug) {
    path = "/work";
  } else if (docType === "legalPage" && slug) {
    path = `/${slug}`;
  }
  return path;
}

/**
 * Opens Draft Mode live preview in a new tab directly from Sanity Studio (/studio).
 */
export function openStudioPreview(docType: string, slug?: string): void {
  if (typeof window === "undefined") return;

  const path = resolveDocumentPath(docType, slug);
  const previewUrl = `/api/draft-mode/enable?path=${encodeURIComponent(
    path
  )}&type=${encodeURIComponent(docType)}`;

  // Keep Referer intact (omit noreferrer) so /api/draft-mode/enable can verify same-origin /studio requests
  window.open(previewUrl, "_blank", "noopener");
}

import { timingSafeEqual } from "node:crypto";
import { draftMode } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const TYPE_REDIRECT_MAP: Record<string, string> = {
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

function secretsMatch(provided: string, expected: string): boolean {
  const providedBuf = Buffer.from(provided);
  const expectedBuf = Buffer.from(expected);
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(providedBuf, expectedBuf);
}

/**
 * GET /api/draft-mode/enable
 * Enables Next.js Draft Mode when triggered from Sanity Studio (/studio)
 * or with a matching SANITY_REVALIDATE_SECRET query parameter.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const { searchParams } = req.nextUrl;
  const providedSecret = searchParams.get("secret") || "";
  const docType = searchParams.get("type") || "homePage";
  const explicitPath = searchParams.get("path");

  const referer = req.headers.get("referer") || "";
  const secFetchSite = req.headers.get("sec-fetch-site");
  const reqHost = (
    req.headers.get("x-forwarded-host") ||
    req.headers.get("host") ||
    req.nextUrl.host
  )
    .split(",")[0]
    .trim()
    .toLowerCase();

  let isFromStudio = false;
  if (referer) {
    try {
      const refUrl = new URL(referer);
      isFromStudio =
        refUrl.host.toLowerCase() === reqHost &&
        refUrl.pathname.startsWith("/studio") &&
        (secFetchSite === null || secFetchSite === "same-origin");
    } catch {
      isFromStudio = false;
    }
  }

  const hasValidSecret = Boolean(
    secret && providedSecret && secretsMatch(providedSecret, secret)
  );

  if (!hasValidSecret && !isFromStudio) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  const draft = await draftMode();
  draft.enable();

  let destination = "/";
  if (
    explicitPath &&
    explicitPath.startsWith("/") &&
    !explicitPath.startsWith("//") &&
    !explicitPath.startsWith("/\\")
  ) {
    destination = explicitPath;
  } else if (docType && TYPE_REDIRECT_MAP[docType]) {
    destination = TYPE_REDIRECT_MAP[docType];
  }

  const proto = (req.headers.get("x-forwarded-proto") || req.nextUrl.protocol.replace(":", ""))
    .split(",")[0]
    .trim();
  const safeOrigin = `${proto}://${reqHost}`.replace("0.0.0.0", "localhost");
  return NextResponse.redirect(new URL(destination, safeOrigin));
}

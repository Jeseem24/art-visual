import { revalidatePath, revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

export const runtime = "nodejs";

interface SanityWebhookBody {
  _id?: string;
  _type?: string;
  slug?: { current?: string } | string;
}

interface InvalidationTarget {
  tags: string[];
  paths: { path: string; type?: "page" | "layout" }[];
}

const SAFE_SLUG_REGEX = /^[a-z0-9-]+$/i;

const TYPE_TARGET_MAP: Record<string, InvalidationTarget> = {
  homePage: {
    tags: ["homePage"],
    paths: [{ path: "/", type: "page" }],
  },
  aboutPage: {
    tags: ["aboutPage"],
    paths: [{ path: "/about", type: "page" }],
  },
  servicesPage: {
    tags: ["servicesPage"],
    paths: [{ path: "/services", type: "page" }],
  },
  serviceItem: {
    tags: ["serviceItem", "servicesPage"],
    paths: [
      { path: "/services", type: "page" },
      { path: "/", type: "page" },
      { path: "/sitemap.xml", type: "page" },
    ],
  },
  workPage: {
    tags: ["workPage"],
    paths: [{ path: "/work", type: "page" }],
  },
  featuredWork: {
    tags: ["featuredWork", "workPage"],
    paths: [
      { path: "/work", type: "page" },
      { path: "/", type: "page" },
      { path: "/about", type: "page" },
    ],
  },
  testimonial: {
    tags: ["testimonial"],
    paths: [
      { path: "/", type: "page" },
      { path: "/about", type: "page" },
    ],
  },
  faqItem: {
    tags: ["faqItem"],
    paths: [{ path: "/", type: "page" }],
  },
  contactPage: {
    tags: ["contactPage"],
    paths: [{ path: "/contact", type: "page" }],
  },
  legalPage: {
    tags: ["legalPage"],
    paths: [
      { path: "/privacy", type: "page" },
      { path: "/terms", type: "page" },
      { path: "/sitemap.xml", type: "page" },
    ],
  },
  navbarSettings: {
    tags: ["navbarSettings", "layout"],
    paths: [{ path: "/", type: "layout" }],
  },
  ctaBanner: {
    tags: ["ctaBanner", "layout"],
    paths: [{ path: "/", type: "layout" }],
  },
  siteSettings: {
    tags: ["siteSettings", "layout"],
    paths: [
      { path: "/", type: "layout" },
      { path: "/privacy", type: "page" },
      { path: "/terms", type: "page" },
    ],
  },
};

/**
 * POST /api/revalidate
 * Handles webhook notifications from Sanity Content Lake.
 * Verifies cryptographic HMAC SHA-256 signature and purges affected tags/paths immediately.
 */
export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;

    if (!secret) {
      console.error("[Revalidate API] Revalidation secret is not configured.");
      return NextResponse.json(
        { message: "Revalidation service is not configured." },
        { status: 500 }
      );
    }

    const { isValidSignature, body } = await parseBody<SanityWebhookBody>(
      req,
      secret,
      true
    );

    if (!isValidSignature) {
      console.warn("[Revalidate API] Request rejected: Invalid HMAC signature.");
      return NextResponse.json(
        { message: "Invalid signature." },
        { status: 401 }
      );
    }

    if (!body?._type) {
      return NextResponse.json(
        { message: "Bad request: missing document _type in payload." },
        { status: 400 }
      );
    }

    const docType = body._type;
    const target = TYPE_TARGET_MAP[docType];
    const rawSlug = typeof body.slug === "string" ? body.slug : body.slug?.current;
    const slug = rawSlug && SAFE_SLUG_REGEX.test(rawSlug) ? rawSlug : undefined;

    const purgedTags: string[] = [];
    const purgedPaths: string[] = [];

    if (target) {
      for (const tag of target.tags) {
        revalidateTag(tag, { expire: 0 });
        purgedTags.push(tag);
      }

      for (const { path, type } of target.paths) {
        revalidatePath(path, type);
        purgedPaths.push(type ? `${path} (${type})` : path);
      }

      if (slug) {
        revalidateTag(slug, { expire: 0 });
        purgedTags.push(slug);

        if (docType === "serviceItem") {
          const servicePath = `/services/${slug}`;
          revalidatePath(servicePath, "page");
          purgedPaths.push(`${servicePath} (page)`);
        } else if (docType === "legalPage") {
          const legalTag = `legalPage:${slug}`;
          revalidateTag(legalTag, { expire: 0 });
          purgedTags.push(legalTag);
        }
      }
    } else {
      revalidatePath("/", "layout");
      purgedPaths.push("/ (layout fallback)");
    }

    return NextResponse.json({
      status: 200,
      revalidated: true,
      documentType: docType,
      purgedTags,
      purgedPaths,
      now: Date.now(),
    });
  } catch (err: unknown) {
    console.error("[Revalidate API] Error processing revalidation webhook:", err);
    return NextResponse.json(
      { message: "Internal server error." },
      { status: 500 }
    );
  }
}

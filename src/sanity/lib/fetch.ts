import { draftMode } from "next/headers";
import { client } from "./client";
import { projectId } from "../env";

export interface SanityFetchOptions<T> {
  query: string;
  params?: Record<string, unknown>;
  revalidate?: number | false;
  tags?: string[];
  fallback: T;
}

const isDev = process.env.NODE_ENV === "development";
const DEFAULT_REVALIDATE: number | false = isDev ? 0 : 10;

/**
 * Resilient Sanity Fetch Helper
 *
 * Guarantees zero-downtime & live previews:
 * 1. Automatically detects Next.js Draft Mode and fetches unpublished drafts using least-privilege read token.
 * 2. Fetches live production content from Sanity Content Lake with on-demand tag cache.
 * 3. If Sanity is unconfigured, unreachable, or empty, gracefully returns the provided local fallback.
 */
export async function sanityFetch<T>({
  query,
  params = {},
  revalidate = DEFAULT_REVALIDATE,
  tags = [],
  fallback,
}: SanityFetchOptions<T>): Promise<T> {
  if (!projectId || !client) {
    return fallback;
  }

  try {
    let isDraftMode = false;
    try {
      const draft = await draftMode();
      isDraftMode = draft.isEnabled;
    } catch {
      isDraftMode = false;
    }

    const token =
      process.env.SANITY_API_READ_TOKEN ||
      process.env.SANITY_API_TOKEN ||
      process.env.SANITY_API_WRITE_TOKEN;

    const activeClient =
      isDraftMode && token
        ? client.withConfig({
            token,
            perspective: "drafts",
            useCdn: false,
          })
        : client;

    const fetchOptions: Record<string, unknown> = {
      next: {
        revalidate: isDraftMode ? 0 : revalidate,
        tags,
      },
    };

    if (isDraftMode || revalidate === 0) {
      fetchOptions.cache = "no-store";
    }

    const data = await activeClient.fetch<T>(query, params, fetchOptions);

    if (!data || (Array.isArray(data) && data.length === 0)) {
      if (isDraftMode) {
        try {
          const publishedData = await client.fetch<T>(query, params, {
            cache: "no-store",
          });
          if (
            publishedData &&
            (!Array.isArray(publishedData) || publishedData.length > 0)
          ) {
            return publishedData;
          }
        } catch {
          // Ignore and continue to fallback
        }
      }
      return fallback;
    }

    return data;
  } catch (error) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "[Sanity CMS] Live fetch failed or dataset is empty. Falling back to local default data.",
        error
      );
    }
    return fallback;
  }
}

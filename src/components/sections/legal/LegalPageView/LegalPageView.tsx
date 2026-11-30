import React from "react";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { HeroHeader } from "@/components/ui/HeroHeader";
import { BreadcrumbJsonLd } from "@/components/seo";
import type { LegalPageData } from "@/lib/legal/legalPages";
import styles from "./LegalPageView.module.css";

interface LegalPageViewProps {
  data: LegalPageData;
}

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className={styles.paragraph}>{children}</p>,
    h2: ({ children }) => <h2 className={styles.heading2}>{children}</h2>,
    h3: ({ children }) => <h3 className={styles.heading3}>{children}</h3>,
    h4: ({ children }) => <h4 className={styles.heading4}>{children}</h4>,
    blockquote: ({ children }) => (
      <blockquote className={styles.callout}>{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className={styles.bulletList}>{children}</ul>,
    number: ({ children }) => <ol className={styles.numberList}>{children}</ol>,
  },
  listItem: {
    bullet: ({ children }) => <li className={styles.listItem}>{children}</li>,
    number: ({ children }) => <li className={styles.listItem}>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong className={styles.strong}>{children}</strong>,
    em: ({ children }) => <em className={styles.em}>{children}</em>,
    underline: ({ children }) => <span className={styles.underline}>{children}</span>,
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      const isExternal = href.startsWith("http://") || href.startsWith("https://");
      if (isExternal) {
        return (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.link}
          >
            {children}
          </a>
        );
      }
      return (
        <Link href={href} className={styles.link}>
          {children}
        </Link>
      );
    },
  },
};

function formatDateLabel(dateStr?: string): string | null {
  if (!dateStr) return null;
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

/**
 * Shared Sanity-powered view for /privacy and /terms legal pages.
 * Contact details are automatically pulled from Sanity Site Settings.
 */
export function LegalPageView({ data }: LegalPageViewProps) {
  const lastUpdatedLabel = formatDateLabel(data.lastUpdated);
  const otherSlug = data.slug === "privacy" ? "terms" : "privacy";
  const otherLabel =
    data.slug === "privacy" ? "Terms & Conditions" : "Privacy Policy";

  const { brandName, email, phone, location, locationUrl } = data.contact;
  const phoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <div className={styles.legalPage}>
      <BreadcrumbJsonLd
        items={[{ name: data.title, path: `/${data.slug}` }]}
      />

      <section className={styles.heroSection}>
        <Container>
          <HeroHeader
            badge={data.badgeText ? <Badge>{data.badgeText}</Badge> : undefined}
            headline={{ line1: data.title }}
            subtitle={data.subtitle}
            subtitleMaxWidth={680}
          />

          {lastUpdatedLabel && (
            <div className={styles.metaRow}>
              <span className={styles.metaItem}>
                <span className={styles.metaLabel}>Last Updated:</span>{" "}
                {lastUpdatedLabel}
              </span>
            </div>
          )}
        </Container>
      </section>

      <section className={styles.contentSection}>
        <Container size="narrow">
          <article className={styles.article}>
            <PortableText
              value={data.body}
              components={portableTextComponents}
            />
          </article>

          <aside className={styles.footerCard} aria-label="Legal contact details">
            <div className={styles.footerCardInfo}>
              <h2 className={styles.footerCardTitle}>Contact {brandName}</h2>
              <p className={styles.footerCardText}>
                Phone:{" "}
                <a href={phoneHref} className={styles.link}>
                  {phone}
                </a>{" "}
                &middot; Email:{" "}
                <a href={`mailto:${email}`} className={styles.link}>
                  {email}
                </a>
              </p>
              <p className={styles.footerCardText}>
                Location:{" "}
                {locationUrl ? (
                  <a
                    href={locationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    {location}
                  </a>
                ) : (
                  location
                )}
              </p>
            </div>
            <Link href={`/${otherSlug}`} className={styles.crossLink}>
              Read {otherLabel} &rarr;
            </Link>
          </aside>
        </Container>
      </section>
    </div>
  );
}

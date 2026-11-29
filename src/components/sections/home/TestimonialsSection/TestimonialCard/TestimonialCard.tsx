import React, { memo } from "react";
import Image from "next/image";
import type { TestimonialItem } from "../constants";
import styles from "./TestimonialCard.module.css";

export interface TestimonialCardProps extends TestimonialItem {
  className?: string;
}

/**
 * 5 Star rating SVG component
 */
const StarRating = () => (
  <svg
    className={styles.starRating}
    width="109"
    height="22"
    viewBox="0 0 108.906 21.7814"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="5 out of 5 stars"
    role="img"
  >
    <path
      d="M10.8906 0.000168015L13.3357 7.52541L21.2482 7.52541L14.8469 12.1763L17.292 19.7015L10.8906 15.0506L4.48928 19.7015L6.93437 12.1763L0.533025 7.52541L8.44553 7.52541L10.8906 0.000168015Z"
      fill="#DF0000"
    />
    <path
      d="M32.6718 0L35.1169 7.52524L43.0294 7.52524L36.6281 12.1761L39.0732 19.7013L32.6718 15.0505L26.2705 19.7013L28.7156 12.1761L22.3142 7.52524L30.2267 7.52524L32.6718 0Z"
      fill="#DF0000"
    />
    <path
      d="M54.4531 0L56.8982 7.52524L64.8107 7.52524L58.4094 12.1761L60.8545 19.7013L54.4531 15.0505L48.0518 19.7013L50.4969 12.1761L44.0955 7.52524L52.008 7.52524L54.4531 0Z"
      fill="#DF0000"
    />
    <path
      d="M76.2344 0L78.6795 7.52524L86.592 7.52524L80.1907 12.1761L82.6357 19.7013L76.2344 15.0505L69.833 19.7013L72.2781 12.1761L65.8768 7.52524L73.7893 7.52524L76.2344 0Z"
      fill="#DF0000"
    />
    <path
      d="M98.0157 0L100.461 7.52524L108.373 7.52524L101.972 12.1761L104.417 19.7013L98.0157 15.0505L91.6143 19.7013L94.0594 12.1761L87.6581 7.52524L95.5706 7.52524L98.0157 0Z"
      fill="#DF0000"
    />
  </svg>
);

/**
 * @component TestimonialCard
 * @description Single client review card with avatar, rating, and quote.
 */
export const TestimonialCard = memo(function TestimonialCard({
  name,
  role,
  avatar,
  quote,
  className = "",
}: TestimonialCardProps) {
  return (
    <article className={`${styles.card} ${className}`.trim()}>
      {/* Top Author Row */}
      <div className={styles.header}>
        {/* Avatar with framed border */}
        <div className={styles.avatarFrame}>
          <div className={styles.avatarImageWrapper}>
            <Image
              src={avatar || "/images/testimonials/avatar-1.png"}
              alt={name}
              width={66}
              height={66}
              sizes="(max-width: 767px) 48px, 66px"
              loading="eager"
              decoding="async"
              className={styles.avatarImage}
            />
          </div>
        </div>

        {/* Name, Role & Star Rating */}
        <div className={styles.authorMeta}>
          <h3 className={styles.authorName}>
            {name}
          </h3>
          <p className={styles.authorRole}>
            {role}
          </p>
          <div>
            <StarRating />
          </div>
        </div>
      </div>

      {/* Testimonial Quote */}
      <blockquote className={styles.quote}>
        {quote}
      </blockquote>
    </article>
  );
});


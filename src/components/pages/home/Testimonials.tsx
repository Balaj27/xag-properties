import { ArrowIcon } from "@/components/ui/arrow-icon";
import { ActionLink } from "@/components/ui/action";
import { ReviewRail } from "@/components/ui/review-rail";
import { FullReviewDialog } from "@/components/ui/full-review-dialog";
import Image from "next/image";
import { googleReviewsUrl, googleReviewProfile } from "@/data/google-reviews";
import reviews from "@/data/google-reviews.json";
import styles from "./testimonials.module.css";

function GoogleWordmark() {
  return (
    <span className={styles.google} aria-label="Google">
      {"Google".split("").map((letter, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            color: [
              "#4285f4",
              "#ea4335",
              "#fbbc05",
              "#4285f4",
              "#34a853",
              "#ea4335",
            ][i],
          }}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}
function Stars({ rating }: { rating: number }) {
  return (
    <span
      className={styles.stars}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
        >
          <path
            fill="#dadce0"
            d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.75 5.82 21 7 14.14 2 9.27l6.91-1.01Z"
          />
          <path
            fill="currentColor"
            style={{
              clipPath: `inset(0 ${100 - Math.max(0, Math.min(1, rating - i)) * 100}% 0 0)`,
            }}
            d="m12 2 3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.75 5.82 21 7 14.14 2 9.27l6.91-1.01Z"
          />
        </svg>
      ))}
    </span>
  );
}
function preview(text: string) {
  const paragraph = text.split("\n")[0];
  return paragraph.length <= 260
    ? paragraph
    : paragraph.slice(0, paragraph.lastIndexOf(" ", 240)) + "…";
}
export function Testimonials() {
  const qualifyingReviews = reviews.filter((review) => review.rating >= 4);
  return (
    <section
      className={styles.section}
      aria-labelledby="google-reviews-heading"
    >
      <div className="xag-section-inner">
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>From our community</span>
            <h2 id="google-reviews-heading">
              <GoogleWordmark /> reviews
            </h2>
          </div>
          <ActionLink
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            View on Google
          </ActionLink>
        </div>
        <div className={styles.summary}>
          <div className={styles.profile}>
            <span className={styles.businessIcon} aria-hidden="true">
              <Image
                src="/assets/brand/xag-group-reviews.png"
                alt="XAG Group"
                width={360}
                height={224}
                sizes="96px"
              />
            </span>
            <div>
              <h3>{googleReviewProfile.name}</h3>
              <p>Commercial real estate agency · Richmond, Texas</p>
            </div>
          </div>
          <div className={styles.overall}>
            <div>
              <strong>{googleReviewProfile.rating.toFixed(1)}</strong>
              <Stars rating={googleReviewProfile.rating} />
            </div>
          </div>
        </div>
        <ReviewRail>
          {qualifyingReviews.map((review, index) => (
            <article
              key={review.sourceUrl}
              className={styles.card}
              aria-label={`Review by ${review.name}`}
            >
              <header className={styles.reviewer}>
                <span
                  className={styles.avatar}
                  style={{
                    backgroundColor: [
                      "#405cc6",
                      "#44665b",
                      "#896044",
                      "#785887",
                    ][index % 4],
                  }}
                  aria-hidden="true"
                >
                  {review.name
                    .split(" ")
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase()}
                </span>
                <div>
                  <a
                    href={review.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {review.name}
                  </a>
                  <span>{review.relativeDate}</span>
                </div>
                <span
                  className={styles.googleMark}
                  aria-label="Posted on Google"
                >
                  G
                </span>
              </header>
              <Stars rating={review.rating} />
              {review.text.length > 300 ? (
                <div className={styles.reviewBody}>
                  <p>{preview(review.text)}</p>
                  <FullReviewDialog
                    name={review.name}
                    text={review.text}
                    sourceUrl={review.sourceUrl}
                  >
                    <div className={styles.dialogReviewer}>
                      <span
                        className={styles.avatar}
                        style={{
                          backgroundColor: [
                            "#405cc6",
                            "#44665b",
                            "#896044",
                            "#785887",
                          ][index % 4],
                        }}
                        aria-hidden="true"
                      >
                        {review.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")
                          .toUpperCase()}
                      </span>
                      <div>
                        <strong>{review.name}</strong>
                        <span>{review.relativeDate}</span>
                      </div>
                      <span
                        className={styles.googleMark}
                        aria-label="Posted on Google"
                      >
                        G
                      </span>
                    </div>
                    <Stars rating={review.rating} />
                  </FullReviewDialog>
                </div>
              ) : (
                <p className={styles.reviewBody}>
                  {review.text || (
                    <em>
                      This reviewer left a star rating without a written
                      comment.
                    </em>
                  )}
                </p>
              )}
              <a
                className={styles.source}
                href={review.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read on Google{" "}
                <span aria-hidden="true">
                  <ArrowIcon />
                </span>
              </a>
            </article>
          ))}
        </ReviewRail>
      </div>
    </section>
  );
}

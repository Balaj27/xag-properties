import { ActionLink } from "@/components/ui/action";
import { PropertyCard } from "@/components/ui/property-card";
import {
  CarouselProvider,
  CarouselTrack,
  CarouselButton,
} from "@/components/ui/property-carousel";
import { properties } from "@/data/properties";
import styles from "./featured.module.css";

const featured = [
  "327-south-48th-lane",
  "205-west-86th-street",
  "47-bedford-avenue",
  "15-central-park-west",
  "89-perry-street",
  "240-east-74th-street",
  "12-wall-street",
  "410-west-23rd-street",
];

export function Featured() {
  return (
    <CarouselProvider>
      <section
        className={`${styles.section} xag-featured`}
        aria-labelledby="featured-heading"
      >
        <div className="xag-section-inner">
          <div className={styles.header}>
            <div className={styles.intro}>
              <span className={styles.eyebrow}>Featured properties</span>
              <h2 id="featured-heading">
                Properties worth
                <br />a second look
              </h2>
              <p>
                A curated selection of properties currently represented by our
                team, each chosen for its character, location, and long-term
                value.
              </p>
            </div>
            <div className={styles.controls}>
              <CarouselButton direction="previous" className={styles.arrow}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="m14 5-7 7 7 7"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                </svg>
              </CarouselButton>
              <CarouselButton direction="next" className={styles.arrow}>
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="m10 5 7 7-7 7"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  />
                </svg>
              </CarouselButton>
            </div>
          </div>
          <CarouselTrack className={styles.track}>
            {featured.map((slug) => (
              <div className={styles.slot} key={slug}>
                <PropertyCard property={properties[slug]} variant="compact" />
              </div>
            ))}
          </CarouselTrack>
          <div className={styles.footer}>
            <ActionLink href="/properties">View All Listings</ActionLink>
          </div>
        </div>
      </section>
    </CarouselProvider>
  );
}

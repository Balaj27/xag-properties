import { brand } from "@/lib/brand";
import { SocialLinks } from "@/components/ui/social-links";
import styles from "./contact-info.module.css";

function ContactIcon({ type }: { type: "address" | "email" | "phone" }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "address" ? (
        <>
          <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ) : type === "email" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 6 9 7 9-7" />
        </>
      ) : (
        <path d="m8 3 3 5-3 2c1 3 3 5 6 6l2-3 5 3c0 3-2 5-4 5C10 21 3 14 3 7c0-2 2-4 5-4Z" />
      )}
    </svg>
  );
}

export function ContactInfo() {
  return (
    <section
      className={styles.card}
      aria-labelledby="contact-information-heading"
    >
      <h2 id="contact-information-heading">Contact information</h2>
      <div className={styles.row}>
        <ContactIcon type="address" />
        <div>
          <h3>Address</h3>
          <address>
            <a
              href={brand.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {brand.address.street}
              <br />
              {brand.address.locality}
            </a>
          </address>
        </div>
      </div>
      <div className={styles.row}>
        <ContactIcon type="email" />
        <div>
          <h3>Email</h3>
          <a href={`mailto:${brand.email}`}>{brand.email}</a>
        </div>
      </div>
      <div className={styles.row}>
        <ContactIcon type="phone" />
        <div>
          <h3>Phone</h3>
          <a href={brand.phoneHref}>{brand.phone}</a>
        </div>
      </div>
      <div className={styles.socials}>
        <h3>Connect with us</h3>
        <SocialLinks />
      </div>
    </section>
  );
}

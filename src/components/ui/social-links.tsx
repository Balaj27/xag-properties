import { brand } from "@/lib/brand";
import styles from "./social-links.module.css";

function SocialIcon({
  name,
}: {
  name: (typeof brand.socials)[number]["icon"];
}) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.5 6.5h.01" strokeWidth="2.5" />
        </>
      ) : name === "linkedin" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7.5 10v7M11 17v-7m0 3c0-4 5.5-4 5.5 0v4M7.5 7h.01" />
        </>
      ) : (
        <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-1.5 1.5-1.5H18V2.2C17.3 2.1 16.2 2 15 2c-3 0-5 1.8-5 5v2H7v4h3v8h4Z" />
      )}
    </svg>
  );
}

export function SocialLinks({
  iconsOnly = false,
  links = brand.socials,
  label = "Follow XAG Properties",
}: {
  iconsOnly?: boolean;
  links?: readonly {
    name: string;
    url: string;
    icon: (typeof brand.socials)[number]["icon"];
  }[];
  label?: string;
}) {
  return (
    <div
      className={`${styles.links} ${iconsOnly ? styles.iconsOnly : ""}`}
      role="group"
      aria-label={label}
    >
      {links.map((social) => (
        <a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          title={social.name}
        >
          <SocialIcon name={social.icon} />
          {!iconsOnly && <span>{social.name}</span>}
        </a>
      ))}
    </div>
  );
}

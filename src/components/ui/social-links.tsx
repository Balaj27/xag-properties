import { useId } from "react";
import { brand } from "@/lib/brand";
import styles from "./social-links.module.css";

function SocialIcon({
  name,
}: {
  name: (typeof brand.socials)[number]["icon"];
}) {
  const gradientId = useId();
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {name === "instagram" ? (
        <>
          <defs>
            <linearGradient
              id={gradientId}
              x1="1"
              y1="23"
              x2="23"
              y2="1"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FEDA75" />
              <stop offset=".25" stopColor="#FA7E1E" />
              <stop offset=".5" stopColor="#D62976" />
              <stop offset=".75" stopColor="#962FBF" />
              <stop offset="1" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect
            x="1"
            y="1"
            width="22"
            height="22"
            rx="6"
            fill={`url(#${gradientId})`}
          />
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="4"
            stroke="white"
            strokeWidth="1.6"
          />
          <circle cx="12" cy="12" r="3.5" stroke="white" strokeWidth="1.6" />
          <circle cx="17" cy="7" r="1" fill="white" />
        </>
      ) : name === "linkedin" ? (
        <>
          <rect x="1" y="1" width="22" height="22" rx="2.5" fill="#0A66C2" />
          <path
            d="M7 10v8M11 18v-8m0 3c0-4 6-4 6 0v5"
            stroke="white"
            strokeWidth="2"
          />
          <circle cx="7" cy="6.5" r="1.3" fill="white" />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path
            d="M13.8 23v-9h3l.5-3h-3.5V9c0-1 .4-1.5 1.8-1.5H18V4.7A25 25 0 0 0 15 4c-3 0-5 1.8-5 5v2H7v3h3v9h3.8Z"
            fill="white"
          />
        </>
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

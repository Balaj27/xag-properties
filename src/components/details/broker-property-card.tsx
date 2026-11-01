import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/data/properties";
import { ActionVisual } from "@/components/ui/action";
import styles from "./details.module.css";

export function BrokerPropertyCard({ property }: { property: Property }) {
  return (
    <Link
      className={styles.listingCard}
      href={`/contact?property=${encodeURIComponent(property.slug)}`}
      aria-label={`Enquire about ${property.title}`}
    >
      <div className={styles.listingImage}>
        <Image
          src={property.image.src}
          alt={property.image.alt}
          width={960}
          height={720}
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
        />
        <span className={styles.listingStatus}>{property.status}</span>
      </div>
      <div className={styles.listingMeta}>
        <span>{property.price}</span>
        <span>{property.area}</span>
      </div>
      <h3>{property.title}</h3>
      <p>{property.location}</p>
      <ActionVisual>Enquire about property</ActionVisual>
    </Link>
  );
}

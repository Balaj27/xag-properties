import Image from "next/image";
import Link from "next/link";
import type { PropertyDetail } from "@/data/property-details";
import { ActionVisual } from "@/components/ui/action";
import styles from "./property-detail.module.css";

export function PropertySummaryCard({
  property,
}: {
  property: PropertyDetail;
}) {
  return (
    <Link className={styles.summaryCard} href={`/properties/${property.slug}`}>
      <div className={styles.summaryImage}>
        <Image
          src={property.image}
          alt={property.title}
          width={960}
          height={640}
          sizes="(max-width:767px) 100vw, 50vw"
        />
        <span>{property.availability}</span>
      </div>
      <div className={styles.summaryMeta}>
        <span>{property.type}</span>
        <span>{property.area}</span>
      </div>
      <h3>{property.title}</h3>
      <p>{property.address}</p>
      <ActionVisual>View property</ActionVisual>
    </Link>
  );
}

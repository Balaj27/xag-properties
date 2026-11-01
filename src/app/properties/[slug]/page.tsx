import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { propertyDetails, getPropertyDetail } from "@/data/property-details";
import { teamProfiles } from "@/data/team-profiles";
import { DetailShell } from "@/components/details/detail-shell";
import { PropertyGallery } from "@/components/details/property-gallery";
import { PropertySummaryCard } from "@/components/details/property-summary-card";
import { ActionLink } from "@/components/ui/action";
import { FaqSection } from "@/components/sections/FaqSection";
import styles from "@/components/details/property-detail.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return propertyDetails.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyDetail(slug);
  if (!property) return { title: "Property not found" };
  return pageMetadata({
    title: property.seoTitle || property.title,
    description:
      property.seoDescription ||
      `${property.area} ${property.type.toLowerCase()} property ${property.availability.toLowerCase()} in ${property.market}. Explore ${property.title}, view photos, and contact XAG Properties.`,
    path: `/properties/${property.slug}`,
  });
}
export default async function PropertyPage({ params }: Props) {
  const { slug } = await params;
  const property = getPropertyDetail(slug);
  if (!property) notFound();
  const broker =
    teamProfiles.find((person) => person.slug === property.brokerSlug) ??
    teamProfiles[0];
  const related = propertyDetails.filter(
    (item) =>
      item.slug !== slug &&
      (property.type === "Residential"
        ? item.type === "Residential"
        : item.type !== "Residential"),
  );
  related.sort(
    (a, b) =>
      Number(b.type === property.type) - Number(a.type === property.type),
  );
  return (
    <DetailShell template="properties">
      <section className={styles.hero} aria-labelledby="property-title">
        <div className="xag-section-inner">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/properties">All properties</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{property.title}</span>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <span className={styles.status}>
                <span />
                {property.availability}
              </span>
              <h1 id="property-title">{property.title}</h1>
              <p className={styles.address}>{property.address}</p>
            </div>
            <div className={styles.heroAside}>
              <div className={styles.price}>
                <span>
                  {property.availability === "For Lease"
                    ? "Lease rate"
                    : "Asking price"}
                </span>
                <strong>{property.price}</strong>
              </div>
              <div className={styles.broker}>
                <Link
                  href={`/team/${broker.slug}`}
                  className={styles.brokerIdentity}
                >
                  <Image src={broker.image} alt="" width={64} height={80} />
                  <span>
                    <strong>{broker.name}</strong>
                    <small>{broker.role}</small>
                  </span>
                </Link>
                <ActionLink href="#property-enquiry">Get in touch</ActionLink>
              </div>
            </div>
          </div>
          <div className={styles.cover}>
            <Image
              src={property.image}
              alt={property.title}
              width={1800}
              height={1000}
              sizes="100vw"
              priority
            />
          </div>
          <dl className={styles.metrics}>
            {[
              { label: "Area", value: property.area },
              { label: "Property type", value: property.type },
              { label: "Availability", value: property.availability },
              { label: "Market", value: property.market },
            ].map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className={styles.overview} aria-labelledby="overview-heading">
        <div className={`xag-section-inner ${styles.overviewGrid}`}>
          <div>
            <span className={styles.eyebrow}>The opportunity</span>
            <h2 id="overview-heading">What’s special</h2>
          </div>
          <div className={styles.copy}>
            <p className={styles.introduction}>{property.introduction}</p>
            {property.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className={styles.highlights}>
              {property.highlights.map((highlight) => (
                <li key={highlight}>
                  <span aria-hidden="true">↗</span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <PropertyGallery title={property.title} images={property.gallery} />
      <section className={styles.details} aria-labelledby="details-heading">
        <div className={`xag-section-inner ${styles.detailsGrid}`}>
          <div>
            <span className={styles.eyebrow}>At a glance</span>
            <h2 id="details-heading">Property details</h2>
            <dl className={styles.facts}>
              {property.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            {property.brochureUrl && (
              <div className={styles.brochure}>
                <div>
                  <h3>Property brochure</h3>
                  <p>Download the property information as a PDF.</p>
                </div>
                <a
                  className="xag-action"
                  href={property.brochureUrl}
                  download={`${property.slug}-brochure.pdf`}
                >
                  <span className="xag-action-label">Download brochure</span>
                </a>
              </div>
            )}
          </div>
          <aside
            className={styles.enquiry}
            id="property-enquiry"
            aria-labelledby="enquiry-heading"
          >
            <span className={styles.eyebrow}>
              Let’s talk about your next move
            </span>
            <h2 id="enquiry-heading">
              I’m interested in
              <br />
              {property.title}
            </h2>
            <p>
              Request property information or arrange a viewing with the listing
              broker.
            </p>
            <Link
              className={styles.enquiryBroker}
              href={`/team/${broker.slug}`}
            >
              <Image src={broker.image} alt="" width={56} height={70} />
              <span>
                <strong>{broker.name}</strong>
                <small>{broker.role}</small>
              </span>
            </Link>
            <div className={styles.contacts}>
              <a
                href={`mailto:${broker.email}?subject=${encodeURIComponent(`Property enquiry: ${property.title}`)}`}
              >
                {broker.email}
              </a>
              <a href={`tel:+1${broker.phone.replace(/\D/g, "")}`}>
                {broker.phone}
              </a>
            </div>
            <ActionLink
              href={`mailto:${broker.email}?subject=${encodeURIComponent(`Property enquiry: ${property.title}`)}`}
            >
              Enquire here
            </ActionLink>
          </aside>
        </div>
      </section>
      <section
        className={styles.related}
        aria-labelledby="related-properties-heading"
      >
        <div className="xag-section-inner">
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.eyebrow}>More properties</span>
              <h2 id="related-properties-heading">
                More properties worth exploring
              </h2>
            </div>
            <ActionLink href="/properties">View all listings</ActionLink>
          </div>
          <div className={styles.relatedGrid}>
            {related.slice(0, 2).map((item) => (
              <PropertySummaryCard key={item.slug} property={item} />
            ))}
          </div>
        </div>
      </section>
      <FaqSection />
    </DetailShell>
  );
}

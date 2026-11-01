import { pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { teamProfiles } from "@/data/team-profiles";
import { getBrokerListings } from "@/data/broker-listings";
import { BrokerPropertyCard } from "@/components/details/broker-property-card";
import { DetailShell } from "@/components/details/detail-shell";
import { ActionLink } from "@/components/ui/action";
import { SocialLinks } from "@/components/ui/social-links";
import styles from "@/components/details/details.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return teamProfiles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const person = teamProfiles.find((person) => person.slug === slug);
  if (!person) return { title: "Team member not found" };
  return pageMetadata({
    title: person.name,
    description: `${person.name}, ${person.role}. Meet your XAG Properties advisor for commercial real estate in Houston and Southeast Texas.`,
    path: `/team/${person.slug}`,
  });
}
export default async function TeamProfilePage({ params }: Props) {
  const { slug } = await params;
  const person = teamProfiles.find((person) => person.slug === slug);
  if (!person) notFound();
  const listings = getBrokerListings(person.slug);
  return (
    <DetailShell template="team">
      <section className={styles.profile} aria-labelledby="profile-name">
        <div className="xag-section-inner">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/team">Our team</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{person.name}</span>
          </nav>
          <div className={styles.profileGrid}>
            <figure className={styles.portrait}>
              <Image
                src={person.image}
                alt={person.name}
                width={1080}
                height={1350}
                sizes="(max-width:767px) 100vw, 43vw"
                priority
              />
            </figure>
            <div>
              <header className={styles.profileHeading}>
                <h1 id="profile-name">{person.name}</h1>
                <p className={styles.role}>{person.role}</p>
                <p className={styles.region}>Houston &amp; Southeast Texas</p>
                <div className={styles.profileContact}>
                  <a href={`mailto:${person.email}`}>{person.email}</a>
                  <a href={`tel:+1${person.phone.replace(/\D/g, "")}`}>
                    {person.phone}
                  </a>
                </div>
                {person.socials.length > 0 && (
                  <SocialLinks
                    links={person.socials}
                    label={`Follow ${person.name}`}
                  />
                )}
              </header>
              {person.memberships.length > 0 && (
                <ul
                  className={styles.memberships}
                  aria-label="Professional memberships"
                >
                  {person.memberships.map((membership) => (
                    <li key={membership}>Member – {membership}</li>
                  ))}
                </ul>
              )}
              <div className={styles.bio}>
                <p className={styles.introduction}>{person.introduction}</p>
                {person.biography.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className={styles.focus}>
                <h2>Areas of focus</h2>
                <ul>
                  {person.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className={styles.related}
        aria-labelledby="broker-listings-heading"
      >
        <div className="xag-section-inner">
          <div className={styles.relatedHeader}>
            <div>
              <span className={styles.eyebrow}>Property listings</span>
              <h2 id="broker-listings-heading">Listed by {person.name}</h2>
              <p>
                Explore available properties and get in touch to discuss your
                next move.
              </p>
            </div>
            <ActionLink href="/properties">View all listings</ActionLink>
          </div>
          <div className={styles.brokerListings}>
            {listings.map((property) => (
              <BrokerPropertyCard key={property.slug} property={property} />
            ))}
          </div>
        </div>
      </section>
    </DetailShell>
  );
}

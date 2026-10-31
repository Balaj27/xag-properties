import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { teamProfiles } from "@/data/team-profiles";
import { TeamCard } from "@/components/ui/team-card";
import { DetailShell } from "@/components/details/detail-shell";
import { ActionLink } from "@/components/ui/action";
import styles from "@/components/details/details.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return teamProfiles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const person = teamProfiles.find((person) => person.slug === slug);
  if (!person) return { title: "Team member not found" };
  return {
    title: person.name,
    description: person.introduction,
    alternates: { canonical: `/team/${person.slug}` },
  };
}
export default async function TeamProfilePage({ params }: Props) {
  const { slug } = await params;
  const person = teamProfiles.find((person) => person.slug === slug);
  if (!person) notFound();
  const current = teamProfiles.indexOf(person);
  const related = [
    teamProfiles[(current + 1) % teamProfiles.length],
    teamProfiles[(current + 2) % teamProfiles.length],
  ];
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
                <ActionLink href="/contact">Get in touch</ActionLink>
              </header>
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
      <section className={styles.related} aria-labelledby="more-team-heading">
        <div className="xag-section-inner">
          <div className={styles.relatedHeader}>
            <div>
              <span className={styles.eyebrow}>Our team</span>
              <h2 id="more-team-heading">More team members</h2>
              <p>
                Meet the people who bring local knowledge and a personal
                approach to every engagement.
              </p>
            </div>
            <ActionLink href="/team">Meet all team</ActionLink>
          </div>
          <div className={`${styles.relatedGrid} ${styles.relatedTeam}`}>
            {related.map((member) => (
              <TeamCard key={member.slug} person={member} />
            ))}
          </div>
        </div>
      </section>
    </DetailShell>
  );
}

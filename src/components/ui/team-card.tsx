import { ArrowIcon } from "@/components/ui/arrow-icon";
import Image from "next/image";
import Link from "next/link";
import { team } from "@/data/team";

type TeamMember = (typeof team)[number];

export function TeamCard({ person }: { person: TeamMember }) {
  return (
    <article className="xag-team-card">
      <Link
        href={`/team/${person.slug}`}
        className="xag-team-profile-link"
        aria-label={`View ${person.name}'s profile`}
      >
        <div className="xag-team-photo">
          <Image
            src={person.image}
            alt={person.name}
            width={800}
            height={1000}
            sizes="(max-width: 767px) 45vw, (max-width: 1023px) 46vw, 32vw"
          />
        </div>
        <div className="xag-team-caption">
          <div>
            <h3>{person.name}</h3>
            <p>{person.role}</p>
          </div>
          <span className="xag-team-arrow" aria-hidden="true">
            <ArrowIcon />
          </span>
        </div>
      </Link>
    </article>
  );
}

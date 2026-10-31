import { ActionLink } from "@/components/ui/action";
import Image from "next/image";
import Link from "next/link";
import { team } from "@/data/team";

export function TeamGrid({ heading = false }: { heading?: boolean }) {
  return (
    <section className="xag-team-section" aria-label="The XAG Properties team">
      <div className="xag-section-inner">
        {heading && (
          <div className="xag-section-heading">
            <div>
              <span className="xag-eyebrow">Our people</span>
              <h2>The people behind XAG.</h2>
            </div>
            <ActionLink href="/team">Meet the team</ActionLink>
          </div>
        )}
        <div className="xag-team-grid">
          {team.map((person) => (
            <article className="xag-team-card" key={person.name}>
              <div className="xag-team-photo">
                <Image
                  src={person.image}
                  alt={person.name}
                  width={800}
                  height={800}
                  sizes="(max-width: 767px) 45vw, (max-width: 1023px) 46vw, 24vw"
                />
              </div>
              <div className="xag-team-caption">
                <div>
                  <h3>{person.name}</h3>
                  <p>XAG Properties</p>
                </div>
                <Link
                  href="/contact"
                  aria-label={`Contact the team about speaking with ${person.name}`}
                >
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

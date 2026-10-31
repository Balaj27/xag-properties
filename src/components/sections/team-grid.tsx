import { TeamCard } from "@/components/ui/team-card";
import { ActionLink } from "@/components/ui/action";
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
            <TeamCard key={person.slug} person={person} />
          ))}
        </div>
      </div>
    </section>
  );
}

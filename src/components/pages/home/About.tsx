import { ActionLink } from "@/components/ui/action";
import Image from "next/image";
import { principal } from "@/data/team";

export function About() {
  return (
    <section className="xag-home-about" aria-labelledby="home-about-heading">
      <div className="xag-section-inner xag-home-about-grid">
        <figure className="xag-home-about-portrait">
          <div className="xag-home-about-image">
            <Image
              src={principal.image}
              alt={`${principal.name} — XAG Properties`}
              fill
              sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 42vw, 33vw"
            />
          </div>
          <figcaption className="xag-home-about-caption">
            <span className="xag-home-about-name">{principal.name}</span>
            <span className="xag-home-about-caption-meta">
              {principal.role}
            </span>
          </figcaption>
        </figure>
        <div className="xag-home-about-content">
          <span className="xag-eyebrow">About</span>
          <h2 id="home-about-heading">
            Your CRE
            <br />
            Advisors
          </h2>
          <div className="xag-home-about-copy">
            <p>
              XAG advisors track submarket rents, traffic counts, and tenant
              demand across Texas’ emerging corridors, with a special focus on
              the Houston MSA. Our relationship-driven execution draws on a
              combined 100+ years in the Houston market, with relationships with
              landlords, tenants, and capital sources built deal by deal over
              the years.
            </p>
            <p>
              Houston roots. Local insight. XAG advisors called Houston home
              before it became the growth story. They’ve not only lived this
              growth but participated in it through their own projects. That
              development-side experience runs deep: most XAG advisors have
              personally developed commercial real estate in Houston or invested
              their own funds in CRE projects across the city with various
              developers.
            </p>
          </div>
          <ActionLink href="/about" onDark>
            Learn more
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

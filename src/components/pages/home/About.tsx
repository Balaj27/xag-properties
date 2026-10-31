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
            Delivering excellence
            <br />
            in real estate
          </h2>
          <div className="xag-home-about-copy">
            <p>
              Real estate is more than property. It is about understanding the
              market, seeing opportunities clearly, and knowing when the right
              decision requires patience, precision, or a different perspective.
              We work closely with our clients to understand what matters to
              them, combining local market knowledge with thoughtful strategy
              and honest advice. From the first conversation to the final
              closing, every detail is handled with care, clear communication,
              and a focus on achieving the best possible outcome.
            </p>
            <p>
              We believe the best results come from strong relationships and a
              clear, considered approach. No unnecessary pressure, no shortcuts,
              just experienced guidance focused on what matters most to you.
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

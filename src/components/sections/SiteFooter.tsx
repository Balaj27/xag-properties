import { ActionLink } from "@/components/ui/action";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { brand } from "@/lib/brand";
import { SocialLinks } from "@/components/ui/social-links";
import { services } from "@/data/services";
const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Properties", "/properties"],
  ["Team", "/team"],
  ["News Room", "/blog"],
  ["Contact", "/contact"],
] as const;
export function SiteFooter() {
  return (
    <footer className="xag-footer">
      <div className="xag-section-inner">
        <div className="xag-footer-top">
          <div>
            <Link href="/" aria-label="XAG Properties home">
              <BrandLogo light />
            </Link>
            <p>
              Built on partnership.
              <br />
              Backed by experience.
            </p>
            <div className="xag-footer-socials">
              <SocialLinks iconsOnly />
            </div>
          </div>
          <div>
            <span className="xag-eyebrow">Explore</span>
            <nav aria-label="Footer navigation">
              {links.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <span className="xag-eyebrow">Services</span>
            <nav className="xag-footer-services" aria-label="Footer services">
              {services.map((service) => (
                <Link key={service.id} href={`/services/${service.id}`}>
                  {service.title}
                </Link>
              ))}
            </nav>
          </div>
          <div className="xag-footer-contact">
            <span className="xag-eyebrow">Let’s connect</span>
            <ActionLink href="/contact" onDark>
              Get in touch
            </ActionLink>
            <address className="xag-footer-address">
              <a
                href={brand.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {brand.address.street}
                <br />
                {brand.address.locality}
              </a>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
              <a href={brand.phoneHref}>{brand.phone}</a>
            </address>
          </div>
        </div>
        <div className="xag-footer-bottom">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

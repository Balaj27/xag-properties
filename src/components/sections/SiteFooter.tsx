import { ActionLink } from "@/components/ui/action";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { brand } from "@/lib/brand";
const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Properties", "/properties"],
  ["Team", "/team"],
  ["Blog", "/blog"],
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
          <div className="xag-footer-contact">
            <span className="xag-eyebrow">Let’s connect</span>
            <ActionLink href="/contact" onDark>
              Get in touch
            </ActionLink>
            <p>{brand.region}</p>
          </div>
        </div>
        <div className="xag-footer-bottom">
          <p>
            © {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p>
            Property listings and editorial content are samples pending final
            website copy.
          </p>
        </div>
      </div>
    </footer>
  );
}

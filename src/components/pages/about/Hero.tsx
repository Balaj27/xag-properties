import { BrandLogo } from "@/components/ui/brand-logo";
import { brand } from "@/lib/brand";
export function Hero() {
  return (
    <section className="xag-about-hero">
      <div className="xag-section-inner">
        <div className="xag-about-top">
          <div>
            <span className="xag-eyebrow">About XAG Properties</span>
            <h1>
              Built on partnership.
              <br />
              Backed by experience.
            </h1>
          </div>
          <div className="xag-about-mark">
            <BrandLogo light />
          </div>
        </div>
        <div className="xag-about-bottom">
          <p>Local expertise. Lasting relationships.</p>
          <span>{brand.region}</span>
        </div>
      </div>
    </section>
  );
}

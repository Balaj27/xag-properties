import Image from "next/image";
import { PartnerMarquee } from "@/components/ui/partner-marquee";
const gallery = [
  ["01.png", "Starbucks"],
  ["02.png", "Allstate"],
  ["03.png", "Ashley HomeStore"],
  ["04.png", "Phillips 66"],
  ["05.png", "Domino’s"],
  ["06.png", "KFC"],
  ["07.png", "PJ’s Coffee"],
  ["08.png", "Exxon"],
  ["09.png", "Papa Johns"],
  ["10.png", "Church’s Chicken"],
  ["11.png", "Chevron"],
  ["12.png", "Subway"],
  ["13.png", "Shell"],
  ["14.png", "Ziggi’s Coffee"],
  ["15.png", "Action Behavior Centers"],
  ["16.png", "Top Sushi"],
  ["17.png", "TaD’s"],
  ["18.png", "easyvet"],
  ["19.png", "Primecare Medical Group"],
  ["20.png", "Hooray"],
  ["21.png", "Flooring Land"],
  ["22.jpg", "Dental Garden"],
  ["23.png", "Early Bird Cafe"],
  ["24.jpg", "Texas Eyecare & Optical"],
  ["25.png", "Elite Chiropractic & Sports Therapy"],
] as const;
export function Press() {
  return (
    <section className="xag-partners">
      <div className="xag-section-inner">
        <div className="xag-section-heading">
          <div>
            <span className="xag-eyebrow">Our relationships</span>
            <h2>Partners we have worked with.</h2>
          </div>
        </div>
        <PartnerMarquee>
          {gallery.map(([file, name]) => (
            <div className="xag-partner-logo" key={file}>
              <Image
                src={"/assets/gallery/" + file}
                alt={name}
                width={200}
                height={110}
                sizes="(max-width: 767px) 148px, 200px"
              />
            </div>
          ))}
        </PartnerMarquee>
      </div>
    </section>
  );
}

import { templateStyle as s } from "@/lib/template-style";

import { PropertyCard } from "@/components/ui/property-card";
import { properties } from "@/data/properties";

export function Content() {
  return (
    <section className={"framer-1p6uuit"} data-framer-name={"Content"}>
      <div className={"framer-1r11ai1"} data-framer-name={"Container"}>
        <div className={"framer-1ti7a5f"} data-framer-name={"Spacer"}></div>
        <div className={"framer-mkn930"}>
          <div
            className={"framer-1t5a8p0"}
            id={"properties"}
            style={s({ opacity: "1", transform: "none" })}
          >
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["327-south-48th-lane"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["89-perry-street"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["205-west-86th-street"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["240-east-74th-street"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["47-bedford-avenue"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["15-central-park-west"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["12-wall-street"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["410-west-23rd-street"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["501-west-110th-street"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
            <div className={"ssr-variant"}>
              <div
                className={"framer-eudr03"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-pz8agr-container"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <PropertyCard
                    property={properties["28-greenwich-street"]}
                    variant={"grid"}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className={"framer-nvvmge"}>
            <div className={"framer-80qyer"} data-framer-name={"Spacer"}></div>
            <div className={"framer-p7og8n"} data-border={"true"}>
              <div className={"ssr-variant"}>
                <div
                  className={"framer-ztagcu"}
                  data-framer-name={"That's all."}
                  style={s({ transform: "none" })}
                >
                  <div
                    dir={"auto"}
                    style={s({
                      "--font-selector": "RlM7U2VudGllbnQtbGlnaHQgaXRhbGlj",
                      "--framer-font-family":
                        '"Sentient", "Sentient Placeholder", serif',
                      "--framer-font-style": "italic",
                      "--framer-font-weight": "300",
                      "--framer-letter-spacing": "-0.01em",
                      "--framer-line-height": "24px",
                      "--framer-text-color":
                        "var(--token-1d1ea943-1744-4c31-a451-65d4c25fbbfe, rgb(27, 31, 75))",
                    })}
                    className={"framer-text"}
                  >
                    {"That's all."}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

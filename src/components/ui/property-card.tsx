import type { Property } from "@/data/properties";
import { templateStyle as s } from "@/lib/template-style";

export function PropertyCard({
  property,
  variant = "grid",
}: {
  property: Property;
  variant?: "grid" | "compact";
}) {
  const Heading = variant === "grid" ? "h2" : "h3";
  return (
    <a
      className={`framer-S8etY framer-SastG framer-Xa0yN framer-TaQF5 framer-J28WP framer-EczYv framer-g53twu ${variant === "grid" ? "framer-v-1uuyp5a framer-v-17m3ms2" : "framer-v-g53twu"} framer-17jzurj`}
      data-framer-name={"Compact"}
      href={`/contact?property=${encodeURIComponent(property.slug)}`}
      style={s({ width: "100%", opacity: "1" })}
    >
      <div
        className={"framer-1vjhbp2"}
        data-framer-name={"Cover"}
        style={s({ opacity: "1" })}
      >
        <div
          className={"framer-5etell"}
          data-framer-name={"Image"}
          style={s({ transform: "none", opacity: "1" })}
        >
          <div
            data-framer-background-image-wrapper={"true"}
            style={s({
              position: "absolute",
              borderRadius: "inherit",
              cornerShape: "inherit",
              inset: "0px",
            })}
          >
            <img
              decoding={"auto"}
              loading={"lazy"}
              width={"2560"}
              height={"1600"}
              sizes={
                variant === "grid"
                  ? "(min-width: 768px) 65vw, 100vw"
                  : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 85vw"
              }
              srcSet={property.image.srcSet}
              src={property.image.src}
              alt={property.image.alt}
              style={s({
                display: "block",
                width: "100%",
                height: "100%",
                borderRadius: "inherit",
                cornerShape: "inherit",
                objectPosition: "center center",
                objectFit: "cover",
              })}
            />
          </div>
        </div>
      </div>
      <div
        className={"framer-1vybyda"}
        data-framer-name={"Content"}
        style={s({ opacity: "1" })}
      >
        <div
          className={"framer-10kxts3"}
          data-framer-name={"Border"}
          style={s({
            backgroundColor:
              "var(--token-d136e236-ca0d-489b-8043-4aa0b544eff2, rgb(64, 92, 198))",
            opacity: "1",
          })}
        ></div>
        <div className={"framer-1lrkqtd"} style={s({ opacity: "1" })}>
          <div
            className={"framer-18lkkrh-container"}
            style={s({ opacity: "1" })}
          >
            <div
              className={
                "framer-jNR4d framer-JtFPi framer-ZzPKb framer-191m42e framer-v-191m42e"
              }
              data-framer-name={"Small"}
              style={s({
                backgroundColor:
                  "var(--token-7e90c90d-3b51-41c8-950d-a67dcf7daab7, rgb(242, 244, 248))",
                opacity: "1",
              })}
            >
              <div
                className={"framer-r56de9"}
                data-framer-name={"Tag"}
                style={s({
                  "--extracted-tcooor":
                    "var(--token-76044167-02cf-4553-bb64-c3756e6df319, rgb(58, 58, 58))",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                  opacity: "1",
                })}
              >
                <div
                  className={"framer-text framer-styles-preset-1s655nz"}
                  data-styles-preset={"t9lAJ3Ue_"}
                  dir={"auto"}
                  style={s({
                    "--framer-text-color":
                      "var(--extracted-tcooor, var(--token-76044167-02cf-4553-bb64-c3756e6df319, rgb(58, 58, 58)))",
                  })}
                >
                  {property.status}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"framer-r1lj0k"} style={s({ opacity: "1" })}>
          <div
            className={"framer-h7t2nc"}
            data-framer-name={"Property Address"}
            style={s({ opacity: "1" })}
          >
            <div
              className={"framer-1pdkwyx"}
              data-framer-name={"Name"}
              style={s({
                "--framer-paragraph-spacing": "0px",
                transform: "none",
                opacity: "1",
              })}
            >
              <Heading
                className={"framer-text framer-styles-preset-1j93u46"}
                data-styles-preset={"BIWXdQaZF"}
                dir={"auto"}
              >
                {property.title}
              </Heading>
            </div>
            <div
              className={"framer-jcta8o"}
              data-framer-name={"Location"}
              style={s({
                "--extracted-r6o4lv":
                  "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                "--framer-paragraph-spacing": "0px",
                transform: "none",
                opacity: "1",
              })}
            >
              <p
                className={"framer-text framer-styles-preset-3ukeo9"}
                data-styles-preset={"VYMYYWWiN"}
                dir={"auto"}
                style={s({
                  "--framer-text-color":
                    "var(--extracted-r6o4lv, var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100)))",
                })}
              >
                {property.location}
              </p>
            </div>
          </div>
          <div
            className={"framer-nhywen"}
            data-framer-name={"Property Info"}
            style={s({ opacity: "1" })}
          >
            <div
              className={"framer-zd1v2j"}
              data-framer-name={"Price"}
              style={s({
                "--framer-paragraph-spacing": "0px",
                transform: "none",
                opacity: "1",
              })}
            >
              <div
                className={"framer-text framer-styles-preset-aay5wx"}
                data-styles-preset={"s_RJDO4S_"}
                dir={"auto"}
              >
                {property.price}
              </div>
            </div>
            <div className={"framer-1l3zuf"} style={s({ opacity: "1" })}>
              <div
                className={"framer-15inaua"}
                style={s({
                  "--extracted-tcooor":
                    "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                  opacity: "1",
                })}
              >
                <div
                  className={"framer-text framer-styles-preset-166dqhb"}
                  data-styles-preset={"V1gD0GGGm"}
                  dir={"auto"}
                  style={s({
                    "--framer-text-color":
                      "var(--extracted-tcooor, var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100)))",
                  })}
                >
                  {property.beds}
                </div>
              </div>
              <div
                data-framer-name={"Divider"}
                className={"framer-1x4n96k"}
                style={s({
                  imageRendering: "pixelated",
                  flexShrink: "0",
                  backgroundSize: "100% 100%",
                  backgroundImage:
                    'url("data:image/svg+xml,\u003csvg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 6 14%22>\u003cpath d=%22M 5 1 L 1 13%22 fill=%22transparent%22 stroke=%22rgb(100,100,100)%22 stroke-miterlimit=%2210%22 stroke-dasharray=%22%22 opacity=%220.5%22>\u003c/path>\u003c/svg>")',
                  opacity: "1",
                })}
              ></div>
              <div
                className={"framer-bkxq6p"}
                style={s({
                  "--extracted-tcooor":
                    "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                  opacity: "1",
                })}
              >
                <div
                  className={"framer-text framer-styles-preset-166dqhb"}
                  data-styles-preset={"V1gD0GGGm"}
                  dir={"auto"}
                  style={s({
                    "--framer-text-color":
                      "var(--extracted-tcooor, var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100)))",
                  })}
                >
                  {property.baths}
                </div>
              </div>
              <div
                data-framer-name={"Divider"}
                className={"framer-1haqmwu"}
                style={s({
                  imageRendering: "pixelated",
                  flexShrink: "0",
                  backgroundSize: "100% 100%",
                  backgroundImage:
                    'url("data:image/svg+xml,\u003csvg xmlns=%22http://www.w3.org/2000/svg%22 xmlns:xlink=%22http://www.w3.org/1999/xlink%22 viewBox=%220 0 6 14%22>\u003cpath d=%22M 5 1 L 1 13%22 fill=%22transparent%22 stroke=%22rgb(100,100,100)%22 stroke-miterlimit=%2210%22 stroke-dasharray=%22%22 opacity=%220.5%22>\u003c/path>\u003c/svg>")',
                  opacity: "1",
                })}
              ></div>
              <div
                className={"framer-1bt11ni"}
                style={s({
                  "--extracted-tcooor":
                    "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                  opacity: "1",
                })}
              >
                <div
                  className={"framer-text framer-styles-preset-166dqhb"}
                  data-styles-preset={"V1gD0GGGm"}
                  dir={"auto"}
                  style={s({
                    "--framer-text-color":
                      "var(--extracted-tcooor, var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100)))",
                  })}
                >
                  {property.area}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </a>
  );
}

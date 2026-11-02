import { ActionLink } from "@/components/ui/action";

import { templateStyle as s } from "@/lib/template-style";

export function CallToAction() {
  return (
    <section
      className={
        "framer-6jzxx framer-3YA7M framer-w4Cps framer-egmTh framer-lmtb50 framer-v-18mij64"
      }
      data-framer-name={"Mobile"}
      style={s({
        backgroundColor:
          "var(--token-0ff3852e-cf7e-4606-a50b-f3a82c4f5de8, rgb(27, 31, 75))",
        width: "100%",
        opacity: "1",
      })}
    >
      <div
        className={"framer-1ys76f6"}
        data-framer-name={"Container"}
        style={s({
          backgroundColor:
            "var(--token-0ff3852e-cf7e-4606-a50b-f3a82c4f5de8, rgb(27, 31, 75))",
          opacity: "1",
        })}
      >
        <div
          className={"framer-13f5h9x"}
          data-framer-name={"Bg"}
          style={s({ opacity: "1" })}
        >
          <div
            className={"framer-1vkqimw-container"}
            style={s({ opacity: "1" })}
          >
            <div
              style={s({
                width: "100%",
                height: "100%",
                position: "relative",
                overflow: "hidden",
              })}
            >
              <div
                style={s({
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  left: "0px",
                  top: "0px",
                  transform: "none",
                })}
              >
                <img
                  alt={""}
                  loading={"lazy"}
                  decoding={"async"}
                  src={"/assets/pexels/glass-office-architecture.webp"}
                  srcSet={
                    "/assets/pexels/glass-office-architecture-small.webp 640w, /assets/pexels/glass-office-architecture.webp 1800w"
                  }
                  sizes="100vw"

                  style={s({
                    position: "absolute",
                    width: "100%",
                    height: "calc(100% + 193.8px)",
                    left: "0px",
                    top: "-96.9px",
                    objectFit: "cover",
                    objectPosition: "50% 50%",
                    display: "block",
                  })}
                />
              </div>
              <div
                style={s({
                  position: "absolute",
                  inset: "0px",
                  backgroundColor: "rgba(0, 0, 0, 0)",
                  pointerEvents: "none",
                })}
              ></div>
            </div>
          </div>
          <div
            className={"framer-oohmiz"}
            data-framer-name={"Overlay"}
            style={s({ backgroundColor: "rgba(0, 0, 0, 0.25)", opacity: "1" })}
          ></div>
        </div>
        <div className={"framer-jzpg9j"} style={s({ opacity: "1" })}>
          <div
            className={"framer-16c289u"}
            style={s({
              "--extracted-1of0zx5":
                "var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243))",
              "--framer-paragraph-spacing": "0px",
              opacity: "1",
              transform: "none",
            })}
          >
            <h2
              className={"framer-text framer-styles-preset-1531d0y"}
              data-styles-preset={"dBFbY2GWh"}
              dir={"auto"}
              style={s({
                "--framer-text-color":
                  "var(--extracted-1of0zx5, var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243)))",
              })}
            >
              {"THE RIGHT MOVE"}
            </h2>
          </div>
          <div className={"framer-1qydi0j"} style={s({ opacity: "1" })}>
            <div
              className={"framer-ij1rk7"}
              style={s({
                "--extracted-1of0zx5":
                  "var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243))",
                "--framer-paragraph-spacing": "0px",
                opacity: "1",
                transform: "none",
              })}
            >
              <h2
                className={"framer-text framer-styles-preset-1531d0y"}
                data-styles-preset={"dBFbY2GWh"}
                dir={"auto"}
                style={s({
                  "--framer-text-color":
                    "var(--extracted-1of0zx5, var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243)))",
                })}
              >
                {"STARTS HERE"}
              </h2>
            </div>
          </div>
        </div>
        <div
          className={"framer-kjwvnp"}
          data-framer-name={"Stack"}
          style={s({ opacity: "1", transform: "none" })}
        >
          <div
            className={"framer-198r1gq"}
            style={s({
              "--extracted-r6o4lv":
                "var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243))",
              "--framer-paragraph-spacing": "0px",
              transform: "none",
              opacity: "1",
            })}
          >
            <p
              className={"framer-text framer-styles-preset-1x7suml"}
              data-styles-preset={"e0gGkRtwL"}
              dir={"auto"}
              style={s({
                "--framer-text-color":
                  "var(--extracted-r6o4lv, var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243)))",
              })}
            >
              {
                "Connect with the XAG Properties team to discuss your next move."
              }
            </p>
          </div>
          <div
            className={"framer-baipin-container"}
            style={s({ opacity: "1" })}
          >
            <ActionLink href={"/contact"} onDark>
              Get in touch
            </ActionLink>
          </div>
        </div>
      </div>
    </section>
  );
}

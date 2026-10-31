import { templateStyle as s } from "@/lib/template-style";

export function Hero() {
  return (
    <section className={"framer-trscjo"} data-framer-name={"Hero"}>
      <div className={"framer-1ewderc"} data-framer-name={"Container"}>
        <div className={"framer-1oo6coa"} data-framer-name={"Heading"}>
          <div className={"ssr-variant"}>
            <div
              className={"framer-mdti7s"}
              style={s({ opacity: "1", transform: "none" })}
            >
              <div
                className={"framer-text framer-styles-preset-1cm8sh6"}
                data-styles-preset={"sIa7oO05m"}
                dir={"auto"}
              >
                {"CURATED"}
              </div>
            </div>
          </div>
          <div className={"framer-1d8gnej"}>
            <div className={"ssr-variant"}>
              <div
                className={"framer-j64x1x"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <h1
                  className={"framer-text framer-styles-preset-1cm8sh6"}
                  data-styles-preset={"sIa7oO05m"}
                  dir={"auto"}
                >
                  {"LISTINGS"}
                </h1>
              </div>
            </div>
          </div>
        </div>
        <div className={"ssr-variant"}>
          <div
            className={"framer-xlvf5k"}
            style={s({ opacity: "1", transform: "none" })}
          >
            <div className={"framer-q4la1n"} style={s({ transform: "none" })}>
              <p
                className={"framer-text framer-styles-preset-1v04xs9"}
                data-styles-preset={"V4bG7lKHQ"}
                dir={"auto"}
                style={s({
                  "--framer-text-color":
                    "var(--token-1022ee1f-790a-4676-abbd-54de7d0e4ebf, rgba(27, 31, 75, 0.8))",
                })}
              >
                {
                  "A curated selection of properties currently represented by our team, each chosen for its character, location, and long-term value."
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

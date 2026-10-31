import { templateStyle as s } from "@/lib/template-style";

export function Hero() {
  return (
    <section className={"framer-942fd9"} data-framer-name={"Hero"}>
      <div className={"framer-1pels0p"} data-framer-name={"Container"}>
        <div className={"framer-1ch2j2a"} data-framer-name={"Heading"}>
          <div className={"ssr-variant"}>
            <div
              className={"framer-d3vqct"}
              style={s({ opacity: "1", transform: "none" })}
            >
              <div
                className={"framer-text framer-styles-preset-1cm8sh6"}
                data-styles-preset={"sIa7oO05m"}
                dir={"auto"}
              >
                {"GUIDED BY"}
              </div>
            </div>
          </div>
          <div className={"framer-3dzgr1"}>
            <div className={"ssr-variant"}>
              <div
                className={"framer-146af8w"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <h1
                  className={"framer-text framer-styles-preset-1cm8sh6"}
                  data-styles-preset={"sIa7oO05m"}
                  dir={"auto"}
                >
                  {"EXPERIENCE"}
                </h1>
              </div>
            </div>
          </div>
        </div>
        <div className={"ssr-variant"}>
          <div
            className={"framer-1bj734f"}
            style={s({ opacity: "1", transform: "none" })}
          >
            <div className={"framer-5xr1y2"} style={s({ transform: "none" })}>
              <p
                className={"framer-text framer-styles-preset-1v04xs9"}
                data-styles-preset={"V4bG7lKHQ"}
                dir={"auto"}
                style={s({
                  "--framer-text-color":
                    "var(--token-76044167-02cf-4553-bb64-c3756e6df319, rgb(58, 58, 58))",
                })}
              >
                {
                  "Our advisors bring local knowledge, market perspective, and a thoughtful approach to every buying, selling, and investment decision."
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

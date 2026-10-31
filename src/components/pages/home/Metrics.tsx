import { companyMetrics } from "@/data/metrics";
import { templateStyle as s } from "@/lib/template-style";

export function Metrics() {
  return (
    <section className={"framer-ov8kmb"} data-framer-name={"Metrics"}>
      <div className={"framer-u8630d"} data-framer-name={"Container"}>
        <div
          className={"framer-8cw7k1-container"}
          style={s({ opacity: "1", transform: "none" })}
        >
          <div
            className={
              "framer-qJxCl framer-w4Cps framer-V5Wmi framer-susjfp framer-v-1m8h42t"
            }
            data-framer-name={"On Dark Left - Mobile"}
            style={s({ width: "100%", opacity: "1" })}
          >
            <div
              className={"framer-12iznev-container"}
              style={s({ opacity: "1" })}
            >
              <div
                aria-hidden={"true"}
                style={s({
                  width: "100%",
                  height: "100%",
                  position: "relative",
                  boxSizing: "border-box",
                  opacity: "0",
                  pointerEvents: "none",
                  overflow: "hidden",
                })}
              ></div>
            </div>
            <div
              className={"framer-eg2dik-container"}
              style={s({ opacity: "1" })}
            >
              <div
                className={
                  "framer-L4tuZ framer-L8BBU framer-QQpzn framer-tfuixs framer-v-1uuq0ge"
                }
                data-framer-name={"On Dark"}
                style={s({ opacity: "1" })}
              >
                <div
                  className={"framer-181d86l"}
                  style={s({
                    "--extracted-tcooor":
                      "var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142))",
                    "--framer-paragraph-spacing": "0px",
                    transform: "none",
                    opacity: "1",
                  })}
                >
                  <div
                    className={"framer-text framer-styles-preset-r38csd"}
                    data-styles-preset={"FvnBxoXTt"}
                    dir={"auto"}
                    style={s({
                      "--framer-text-color":
                        "var(--extracted-tcooor, var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142)))",
                    })}
                  >
                    {"Key Figures"}
                  </div>
                </div>
              </div>
            </div>
            <div
              className={"framer-mxgln4"}
              data-framer-name={"Heading"}
              style={s({
                "--framer-paragraph-spacing": "0px",
                "--extracted-1of0zx5":
                  "var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(250, 250, 250))",
                transform: "none",
                opacity: "1",
              })}
            >
              <h2
                className={"framer-text framer-styles-preset-1531d0y"}
                data-styles-preset={"dBFbY2GWh"}
                dir={"auto"}
                style={s({
                  "--framer-text-color":
                    "var(--extracted-1of0zx5, var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(250, 250, 250)))",
                  maxWidth: "20ch",
                })}
              >
                {"The story, \nin numbers"}
              </h2>
            </div>
          </div>
        </div>
        <div className={"framer-1i816yc"}>
          <div
            className={"framer-1p53aw"}
            style={s({ opacity: "1", transform: "none" })}
          >
            <div className={"framer-1unm2l1-container"}>
              <div
                className={
                  "framer-dzYwl framer-PsKPA framer-L8BBU framer-1n2dtst framer-v-bjh4jf"
                }
                data-framer-name={"On Dark - Mobile"}
                style={s({ opacity: "1", width: "100%" })}
              >
                <div className={"framer-j9f9jz"} style={s({ opacity: "1" })}>
                  <div
                    className={"framer-15lcpdj"}
                    data-framer-name={"Border"}
                    style={s({
                      backgroundColor:
                        "var(--token-21fa9b41-267d-4ffb-9112-5aac91b2c053, rgba(255, 255, 255, 0.2))",
                      opacity: "1",
                    })}
                  ></div>
                </div>
                <div className={"framer-rfzbv7"} style={s({ opacity: "1" })}>
                  <div
                    className={"framer-1on721s"}
                    data-framer-name={"Number"}
                    style={s({
                      "--extracted-tcooor":
                        "var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243))",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                      opacity: "1",
                    })}
                  >
                    <div
                      className={"framer-text framer-styles-preset-1e5c5wl"}
                      data-styles-preset={"hTf_vlIh_"}
                      dir={"auto"}
                      style={s({
                        "--framer-text-color":
                          "var(--extracted-tcooor, var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243)))",
                      })}
                    >
                      {companyMetrics[0].value}
                    </div>
                  </div>
                  <div
                    className={"framer-1ptirep"}
                    data-framer-name={"Label"}
                    style={s({
                      "--extracted-tcooor":
                        "var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142))",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                      opacity: "1",
                    })}
                  >
                    <div
                      className={"framer-text framer-styles-preset-r38csd"}
                      data-styles-preset={"FvnBxoXTt"}
                      dir={"auto"}
                      style={s({
                        "--framer-text-color":
                          "var(--extracted-tcooor, var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142)))",
                      })}
                    >
                      {companyMetrics[0].label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={"framer-1em7rk0"}
            style={s({ opacity: "1", transform: "none" })}
          >
            <div className={"framer-a0gnfj-container"}>
              <div
                className={
                  "framer-dzYwl framer-PsKPA framer-L8BBU framer-1n2dtst framer-v-bjh4jf"
                }
                data-framer-name={"On Dark - Mobile"}
                style={s({ opacity: "1", width: "100%" })}
              >
                <div className={"framer-j9f9jz"} style={s({ opacity: "1" })}>
                  <div
                    className={"framer-15lcpdj"}
                    data-framer-name={"Border"}
                    style={s({
                      backgroundColor:
                        "var(--token-21fa9b41-267d-4ffb-9112-5aac91b2c053, rgba(255, 255, 255, 0.2))",
                      opacity: "1",
                    })}
                  ></div>
                </div>
                <div className={"framer-rfzbv7"} style={s({ opacity: "1" })}>
                  <div
                    className={"framer-1on721s"}
                    data-framer-name={"Number"}
                    style={s({
                      "--extracted-tcooor":
                        "var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243))",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                      opacity: "1",
                    })}
                  >
                    <div
                      className={"framer-text framer-styles-preset-1e5c5wl"}
                      data-styles-preset={"hTf_vlIh_"}
                      dir={"auto"}
                      style={s({
                        "--framer-text-color":
                          "var(--extracted-tcooor, var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243)))",
                      })}
                    >
                      {companyMetrics[1].value}
                    </div>
                  </div>
                  <div
                    className={"framer-1ptirep"}
                    data-framer-name={"Label"}
                    style={s({
                      "--extracted-tcooor":
                        "var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142))",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                      opacity: "1",
                    })}
                  >
                    <div
                      className={"framer-text framer-styles-preset-r38csd"}
                      data-styles-preset={"FvnBxoXTt"}
                      dir={"auto"}
                      style={s({
                        "--framer-text-color":
                          "var(--extracted-tcooor, var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142)))",
                      })}
                    >
                      {companyMetrics[1].label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={"framer-1vrn6jg"}
            style={s({ opacity: "1", transform: "none" })}
          >
            <div className={"framer-1ihrd89-container"}>
              <div
                className={
                  "framer-dzYwl framer-PsKPA framer-L8BBU framer-1n2dtst framer-v-bjh4jf"
                }
                data-framer-name={"On Dark - Mobile"}
                style={s({ opacity: "1", width: "100%" })}
              >
                <div className={"framer-j9f9jz"} style={s({ opacity: "1" })}>
                  <div
                    className={"framer-15lcpdj"}
                    data-framer-name={"Border"}
                    style={s({
                      backgroundColor:
                        "var(--token-21fa9b41-267d-4ffb-9112-5aac91b2c053, rgba(255, 255, 255, 0.2))",
                      opacity: "1",
                    })}
                  ></div>
                </div>
                <div className={"framer-rfzbv7"} style={s({ opacity: "1" })}>
                  <div
                    className={"framer-1on721s"}
                    data-framer-name={"Number"}
                    style={s({
                      "--extracted-tcooor":
                        "var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243))",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                      opacity: "1",
                    })}
                  >
                    <div
                      className={"framer-text framer-styles-preset-1e5c5wl"}
                      data-styles-preset={"hTf_vlIh_"}
                      dir={"auto"}
                      style={s({
                        "--framer-text-color":
                          "var(--extracted-tcooor, var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243)))",
                      })}
                    >
                      {companyMetrics[2].value}
                    </div>
                  </div>
                  <div
                    className={"framer-1ptirep"}
                    data-framer-name={"Label"}
                    style={s({
                      "--extracted-tcooor":
                        "var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142))",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                      opacity: "1",
                    })}
                  >
                    <div
                      className={"framer-text framer-styles-preset-r38csd"}
                      data-styles-preset={"FvnBxoXTt"}
                      dir={"auto"}
                      style={s({
                        "--framer-text-color":
                          "var(--extracted-tcooor, var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142)))",
                      })}
                    >
                      {companyMetrics[2].label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className={"framer-1xyulmv"}
            style={s({ opacity: "1", transform: "none" })}
          >
            <div className={"framer-1e7xda6-container"}>
              <div
                className={
                  "framer-dzYwl framer-PsKPA framer-L8BBU framer-1n2dtst framer-v-bjh4jf"
                }
                data-framer-name={"On Dark - Mobile"}
                style={s({ opacity: "1", width: "100%" })}
              >
                <div className={"framer-j9f9jz"} style={s({ opacity: "1" })}>
                  <div
                    className={"framer-15lcpdj"}
                    data-framer-name={"Border"}
                    style={s({
                      backgroundColor:
                        "var(--token-21fa9b41-267d-4ffb-9112-5aac91b2c053, rgba(255, 255, 255, 0.2))",
                      opacity: "1",
                    })}
                  ></div>
                </div>
                <div className={"framer-rfzbv7"} style={s({ opacity: "1" })}>
                  <div
                    className={"framer-1on721s"}
                    data-framer-name={"Number"}
                    style={s({
                      "--extracted-tcooor":
                        "var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243))",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                      opacity: "1",
                    })}
                  >
                    <div
                      className={"framer-text framer-styles-preset-1e5c5wl"}
                      data-styles-preset={"hTf_vlIh_"}
                      dir={"auto"}
                      style={s({
                        "--framer-text-color":
                          "var(--extracted-tcooor, var(--token-8fec4aa0-6a8a-4100-b73b-52a2ff40f1ed, rgb(243, 243, 243)))",
                      })}
                    >
                      {companyMetrics[3].value}
                    </div>
                  </div>
                  <div
                    className={"framer-1ptirep"}
                    data-framer-name={"Label"}
                    style={s({
                      "--extracted-tcooor":
                        "var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142))",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                      opacity: "1",
                    })}
                  >
                    <div
                      className={"framer-text framer-styles-preset-r38csd"}
                      data-styles-preset={"FvnBxoXTt"}
                      dir={"auto"}
                      style={s({
                        "--framer-text-color":
                          "var(--extracted-tcooor, var(--token-4a98acc4-5aa0-420d-8ec5-a08bb9dc3b92, rgb(142, 142, 142)))",
                      })}
                    >
                      {companyMetrics[3].label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"framer-6578ux"} style={s({ transform: "none" })}></div>
      </div>
    </section>
  );
}

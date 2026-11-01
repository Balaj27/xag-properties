import { ActionVisual } from "@/components/ui/action";
import { templateStyle as s } from "@/lib/template-style";

import {
  BlogFilters,
  FilterableBlogCard,
  LoadMore,
} from "@/components/ui/blog-filter";

export function Content() {
  return (
    <section
      id="articles"
      className={"framer-njlgw1"}
      data-framer-name={"Content"}
    >
      <div className={"framer-d22psv"} data-framer-name={"Container"}>
        <div
          className={"framer-uc0uve"}
          data-framer-name={"Heading"}
          style={s({ opacity: "1", transform: "none" })}
        >
          <div
            className={"framer-1y6hm1a"}
            data-framer-name={"Heading"}
            style={s({ transform: "none" })}
          >
            <h2
              className={"framer-text framer-styles-preset-1531d0y"}
              data-styles-preset={"dBFbY2GWh"}
              dir={"auto"}
            >
              {"Explore the news room"}
            </h2>
          </div>
          <BlogFilters className={"framer-1gzfmh2"} />
        </div>
        <div className={"framer-1azeesf"}>
          <div className={"ssr-variant"}>
            <FilterableBlogCard
              category={"Market Insights"}
              className={"framer-m8gdda-container"}
              style={s({ opacity: "1", transform: "none" })}
            >
              <div
                className={
                  "framer-Fct0O framer-SastG framer-ZzPKb framer-11w4oq9 framer-v-4a3z5f"
                }
                data-framer-name={"Mobile"}
                style={s({ width: "100%", opacity: "1" })}
              >
                <a
                  className={"framer-1fuqmfk framer-v8wxsr"}
                  data-framer-name={"Link"}
                  href={"/blog/2026-housing-market-outlook"}
                  style={s({ opacity: "1" })}
                  aria-label={
                    "Read 2026 Housing Market Outlook: What Every Buyer Should Know"
                  }
                ></a>

                <div
                  className={"framer-e1dqlp"}
                  data-framer-name={"Cover"}
                  style={s({ opacity: "1" })}
                >
                  <div
                    className={"framer-hujb7i"}
                    data-framer-name={"Image"}
                    style={s({ transform: "none", opacity: "1" })}
                  >
                    <div
                      style={s({
                        position: "absolute",
                        borderRadius: "inherit",
                        cornerShape: "inherit",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        left: "0",
                      })}
                      data-framer-background-image-wrapper={"true"}
                    >
                      <img
                        decoding={"auto"}
                        loading={"lazy"}
                        width={"1600"}
                        height={"1200"}
                        sizes={
                          "(min-width: 1280px) max((min(100vw - 88px, 1600px) - 24px) / 3, 40px), (min-width: 768px) and (max-width: 1279.98px) max((min(100vw - 88px, 1600px) - 12px) / 2, 40px), (max-width: 767.98px) max(min(100vw - 80px, 1600px), 40px)"
                        }
                        srcSet={
                          "/assets/c2183c0d3047c5ec.webp 512w,/assets/76bcda23df700138.webp 1024w,/assets/b993888ddb3163b1.webp 1600w"
                        }
                        src={"/assets/b993888ddb3163b1.webp"}
                        alt={"XAG Properties real estate"}
                        style={s({
                          display: "block",
                          width: "100%",
                          height: "100%",
                          borderRadius: "inherit",
                          cornerShape: "inherit",
                          objectPosition: "center",
                          objectFit: "cover",
                        })}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={"framer-zes348"}
                  data-framer-name={"Content"}
                  style={s({ opacity: "1" })}
                >
                  <div
                    className={"framer-ailiv3-container"}
                    data-framer-name={"Category"}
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
                          {"Market Insights"}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"framer-1lomdxk"} style={s({ opacity: "1" })}>
                    <div
                      className={"framer-1fd9bwv"}
                      data-framer-name={"Title"}
                      style={s({
                        "--framer-paragraph-spacing": "0px",
                        transform: "none",
                        opacity: "1",
                      })}
                    >
                      <h3
                        className={"framer-text framer-styles-preset-1j93u46"}
                        data-styles-preset={"BIWXdQaZF"}
                        dir={"auto"}
                      >
                        {
                          "2026 Housing Market Outlook: What Every Buyer Should Know"
                        }
                      </h3>
                    </div>
                  </div>
                  <div className={"framer-1arzqp8"} style={s({ opacity: "1" })}>
                    <ActionVisual>Read more</ActionVisual>
                  </div>
                </div>
              </div>
            </FilterableBlogCard>

            <FilterableBlogCard
              category={"Buying Guide"}
              className={"framer-m8gdda-container"}
              style={s({ opacity: "1", transform: "none" })}
            >
              <div
                className={
                  "framer-Fct0O framer-SastG framer-ZzPKb framer-11w4oq9 framer-v-4a3z5f"
                }
                data-framer-name={"Mobile"}
                style={s({ width: "100%", opacity: "1" })}
              >
                <a
                  className={"framer-1fuqmfk framer-v8wxsr"}
                  data-framer-name={"Link"}
                  href={"/blog/7-questions-before-purchasing-property"}
                  style={s({ opacity: "1" })}
                  aria-label={
                    "Read 7 Questions to Ask Before Purchasing Your Next Home"
                  }
                ></a>

                <div
                  className={"framer-e1dqlp"}
                  data-framer-name={"Cover"}
                  style={s({ opacity: "1" })}
                >
                  <div
                    className={"framer-hujb7i"}
                    data-framer-name={"Image"}
                    style={s({ transform: "none", opacity: "1" })}
                  >
                    <div
                      style={s({
                        position: "absolute",
                        borderRadius: "inherit",
                        cornerShape: "inherit",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        left: "0",
                      })}
                      data-framer-background-image-wrapper={"true"}
                    >
                      <img
                        decoding={"auto"}
                        loading={"lazy"}
                        width={"1600"}
                        height={"1200"}
                        sizes={
                          "(min-width: 1280px) max((min(100vw - 88px, 1600px) - 24px) / 3, 40px), (min-width: 768px) and (max-width: 1279.98px) max((min(100vw - 88px, 1600px) - 12px) / 2, 40px), (max-width: 767.98px) max(min(100vw - 80px, 1600px), 40px)"
                        }
                        srcSet={
                          "/assets/4ea6c3bd19cc44e0.webp 512w,/assets/671413739ed0ee90.webp 1024w,/assets/87a685c863640aff.webp 1600w"
                        }
                        src={"/assets/87a685c863640aff.webp"}
                        alt={"XAG Properties real estate"}
                        style={s({
                          display: "block",
                          width: "100%",
                          height: "100%",
                          borderRadius: "inherit",
                          cornerShape: "inherit",
                          objectPosition: "center",
                          objectFit: "cover",
                        })}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={"framer-zes348"}
                  data-framer-name={"Content"}
                  style={s({ opacity: "1" })}
                >
                  <div
                    className={"framer-ailiv3-container"}
                    data-framer-name={"Category"}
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
                          {"Buying Guide"}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"framer-1lomdxk"} style={s({ opacity: "1" })}>
                    <div
                      className={"framer-1fd9bwv"}
                      data-framer-name={"Title"}
                      style={s({
                        "--framer-paragraph-spacing": "0px",
                        transform: "none",
                        opacity: "1",
                      })}
                    >
                      <h3
                        className={"framer-text framer-styles-preset-1j93u46"}
                        data-styles-preset={"BIWXdQaZF"}
                        dir={"auto"}
                      >
                        {"7 Questions to Ask Before Purchasing Your Next Home"}
                      </h3>
                    </div>
                  </div>
                  <div className={"framer-1arzqp8"} style={s({ opacity: "1" })}>
                    <ActionVisual>Read more</ActionVisual>
                  </div>
                </div>
              </div>
            </FilterableBlogCard>

            <FilterableBlogCard
              category={"Seller Tips"}
              className={"framer-m8gdda-container"}
              style={s({ opacity: "1", transform: "none" })}
            >
              <div
                className={
                  "framer-Fct0O framer-SastG framer-ZzPKb framer-11w4oq9 framer-v-4a3z5f"
                }
                data-framer-name={"Mobile"}
                style={s({ width: "100%", opacity: "1" })}
              >
                <a
                  className={"framer-1fuqmfk framer-v8wxsr"}
                  data-framer-name={"Link"}
                  href={"/blog/prepare-your-property-before-listing"}
                  style={s({ opacity: "1" })}
                  aria-label={
                    "Read How to Increase Your Home's Value Before Listing"
                  }
                ></a>

                <div
                  className={"framer-e1dqlp"}
                  data-framer-name={"Cover"}
                  style={s({ opacity: "1" })}
                >
                  <div
                    className={"framer-hujb7i"}
                    data-framer-name={"Image"}
                    style={s({ transform: "none", opacity: "1" })}
                  >
                    <div
                      style={s({
                        position: "absolute",
                        borderRadius: "inherit",
                        cornerShape: "inherit",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        left: "0",
                      })}
                      data-framer-background-image-wrapper={"true"}
                    >
                      <img
                        decoding={"auto"}
                        loading={"lazy"}
                        width={"1600"}
                        height={"1200"}
                        sizes={
                          "(min-width: 1280px) max((min(100vw - 88px, 1600px) - 24px) / 3, 40px), (min-width: 768px) and (max-width: 1279.98px) max((min(100vw - 88px, 1600px) - 12px) / 2, 40px), (max-width: 767.98px) max(min(100vw - 80px, 1600px), 40px)"
                        }
                        srcSet={
                          "/assets/28ef371d0af78ea6.webp 512w,/assets/75ad2f50547d2c89.webp 1024w,/assets/a26b0ba704f6f38d.webp 1600w"
                        }
                        src={"/assets/a26b0ba704f6f38d.webp"}
                        alt={"XAG Properties real estate"}
                        style={s({
                          display: "block",
                          width: "100%",
                          height: "100%",
                          borderRadius: "inherit",
                          cornerShape: "inherit",
                          objectPosition: "center",
                          objectFit: "cover",
                        })}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={"framer-zes348"}
                  data-framer-name={"Content"}
                  style={s({ opacity: "1" })}
                >
                  <div
                    className={"framer-ailiv3-container"}
                    data-framer-name={"Category"}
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
                          {"Seller Tips"}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"framer-1lomdxk"} style={s({ opacity: "1" })}>
                    <div
                      className={"framer-1fd9bwv"}
                      data-framer-name={"Title"}
                      style={s({
                        "--framer-paragraph-spacing": "0px",
                        transform: "none",
                        opacity: "1",
                      })}
                    >
                      <h3
                        className={"framer-text framer-styles-preset-1j93u46"}
                        data-styles-preset={"BIWXdQaZF"}
                        dir={"auto"}
                      >
                        {"How to Increase Your Home's Value Before Listing"}
                      </h3>
                    </div>
                  </div>
                  <div className={"framer-1arzqp8"} style={s({ opacity: "1" })}>
                    <ActionVisual>Read more</ActionVisual>
                  </div>
                </div>
              </div>
            </FilterableBlogCard>

            <FilterableBlogCard
              category={"Neighborhood Guide"}
              className={"framer-m8gdda-container"}
              style={s({ opacity: "1", transform: "none" })}
            >
              <div
                className={
                  "framer-Fct0O framer-SastG framer-ZzPKb framer-11w4oq9 framer-v-4a3z5f"
                }
                data-framer-name={"Mobile"}
                style={s({ width: "100%", opacity: "1" })}
              >
                <a
                  className={"framer-1fuqmfk framer-v8wxsr"}
                  data-framer-name={"Link"}
                  href={"/blog/choosing-a-community-that-fits"}
                  style={s({ opacity: "1" })}
                  aria-label={
                    "Read The Best Family-Friendly Communities to Watch This Year"
                  }
                ></a>

                <div
                  className={"framer-e1dqlp"}
                  data-framer-name={"Cover"}
                  style={s({ opacity: "1" })}
                >
                  <div
                    className={"framer-hujb7i"}
                    data-framer-name={"Image"}
                    style={s({ transform: "none", opacity: "1" })}
                  >
                    <div
                      style={s({
                        position: "absolute",
                        borderRadius: "inherit",
                        cornerShape: "inherit",
                        top: "0",
                        right: "0",
                        bottom: "0",
                        left: "0",
                      })}
                      data-framer-background-image-wrapper={"true"}
                    >
                      <img
                        decoding={"auto"}
                        loading={"lazy"}
                        width={"1600"}
                        height={"1200"}
                        sizes={
                          "(min-width: 1280px) max((min(100vw - 88px, 1600px) - 24px) / 3, 40px), (min-width: 768px) and (max-width: 1279.98px) max((min(100vw - 88px, 1600px) - 12px) / 2, 40px), (max-width: 767.98px) max(min(100vw - 80px, 1600px), 40px)"
                        }
                        srcSet={
                          "/assets/1a8c0c6ed809623a.webp 512w,/assets/8787ae45d1c44a59.webp 1024w,/assets/a76574da12eb8145.webp 1600w"
                        }
                        src={"/assets/a76574da12eb8145.webp"}
                        alt={"XAG Properties real estate"}
                        style={s({
                          display: "block",
                          width: "100%",
                          height: "100%",
                          borderRadius: "inherit",
                          cornerShape: "inherit",
                          objectPosition: "center",
                          objectFit: "cover",
                        })}
                      />
                    </div>
                  </div>
                </div>
                <div
                  className={"framer-zes348"}
                  data-framer-name={"Content"}
                  style={s({ opacity: "1" })}
                >
                  <div
                    className={"framer-ailiv3-container"}
                    data-framer-name={"Category"}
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
                          {"Neighborhood Guide"}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={"framer-1lomdxk"} style={s({ opacity: "1" })}>
                    <div
                      className={"framer-1fd9bwv"}
                      data-framer-name={"Title"}
                      style={s({
                        "--framer-paragraph-spacing": "0px",
                        transform: "none",
                        opacity: "1",
                      })}
                    >
                      <h3
                        className={"framer-text framer-styles-preset-1j93u46"}
                        data-styles-preset={"BIWXdQaZF"}
                        dir={"auto"}
                      >
                        {
                          "The Best Family-Friendly Communities to Watch This Year"
                        }
                      </h3>
                    </div>
                  </div>
                  <div className={"framer-1arzqp8"} style={s({ opacity: "1" })}>
                    <ActionVisual>Read more</ActionVisual>
                  </div>
                </div>
              </div>
            </FilterableBlogCard>

            <div className={"framer-1yismyg-container"}>
              <LoadMore>Load more</LoadMore>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

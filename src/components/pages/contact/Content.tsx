import { ActionButton } from "@/components/ui/action";
import { templateStyle as s } from "@/lib/template-style";

import { ContactForm } from "@/components/ui/contact-form";

export function Content() {
  return (
    <section className={"framer-1xr8u4d"} data-framer-name={"Content"}>
      <div className={"framer-1f2o83z"} data-framer-name={"Container"}>
        <div className={"framer-xehvqt"}>
          <div className={"ssr-variant"}>
            <div className={"framer-1xnw7tz-container"}>
              <div
                className={"framer-tL0bX framer-104hrsk framer-v-1a6l7qp"}
                data-framer-name={"Open"}
                style={s({ height: "100%", width: "100%", opacity: "1" })}
              >
                <div
                  className={"framer-q9ltfe-container"}
                  style={s({
                    transform: "none",
                    transformOrigin: "50% 50% 0px",
                  })}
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
                        transform: "translateY(20.0025px)",
                      })}
                    >
                      <img
                        src={"/assets/35d7c1d12eab07fa.webp"}
                        srcSet={
                          "/assets/8749c19fba76e94d.webp 819w,/assets/35d7c1d12eab07fa.webp 1600w"
                        }
                        alt={""}
                        fetchPriority={"high"}
                        decoding={"async"}
                        style={s({
                          position: "absolute",
                          width: "100%",
                          height: "calc(100% + 200.645px)",
                          left: "0px",
                          top: "-100.323px",
                          objectFit: "cover",
                          objectPosition: "50% 50%",
                          display: "block",
                        })}
                        sizes={
                          "(min-width: 1280px) 100vw, (min-width: 768px) and (max-width: 1279.98px) 100vw, (max-width: 767.98px) 100vw"
                        }
                      />
                    </div>
                    <div
                      style={s({
                        position: "absolute",
                        inset: "0",
                        backgroundColor: "rgba(0, 0, 0, 0)",
                        pointerEvents: "none",
                      })}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"framer-d63lnx"}>
          <div className={"framer-nnc3w6"}>
            <div className={"framer-vq9gks"}>
              <div
                className={"framer-5jp3nn"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <h1
                  className={"framer-text framer-styles-preset-17w2gng"}
                  data-styles-preset={"EEEohBmV2"}
                  dir={"auto"}
                >
                  {"Get in touch "}
                  <br className={"framer-text"} />
                  {"with us"}
                </h1>
              </div>
              <div className={"ssr-variant"}>
                <div
                  className={"framer-1r8gifd"}
                  style={s({ opacity: "1", transform: "none" })}
                >
                  <p
                    className={"framer-text framer-styles-preset-1v04xs9"}
                    data-styles-preset={"V4bG7lKHQ"}
                    dir={"auto"}
                    style={s({
                      "--framer-text-color":
                        "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                    })}
                  >
                    {"Our team is here to answer your questions."}
                  </p>
                </div>
              </div>
            </div>
            <ContactForm className={"framer-x0i3il"}>
              <label
                className={"framer-1o33z93"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-5nzws1"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-1s655nz"}
                    data-styles-preset={"t9lAJ3Ue_"}
                    dir={"auto"}
                  >
                    {"I want to*"}
                  </div>
                </div>
                <div
                  className={
                    "framer-form-input-wrapper framer-form-select-wrapper framer-8xbq7n"
                  }
                >
                  <select
                    name={"Purpose"}
                    required={true}
                    className={"framer-form-input"}
                  >
                    <option value={"selling"}>{"Sell my home"}</option>
                    <option value={"buying"}>{"Buy a home"}</option>
                    <option value={"investing"}>
                      {"Invest in real estate"}
                    </option>
                    <option value={"hello"}>{"Say hello"}</option>
                  </select>
                </div>
              </label>
              <label
                className={"framer-1cexjiu"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-1be2yc3"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-1s655nz"}
                    data-styles-preset={"t9lAJ3Ue_"}
                    dir={"auto"}
                  >
                    {"Full name*"}
                  </div>
                </div>
                <div
                  className={
                    "framer-form-text-input framer-form-input-wrapper framer-bxm3ot framer-form-text-input-type"
                  }
                >
                  <input
                    type={"text"}
                    required={true}
                    name={"Name"}
                    placeholder={"Your name"}
                    className={"framer-form-input framer-form-input-empty"}
                    defaultValue={""}
                    aria-label={"Your name"}
                  />
                </div>
              </label>
              <label
                className={"framer-1pcw9fl"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-1mqtl9k"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-1s655nz"}
                    data-styles-preset={"t9lAJ3Ue_"}
                    dir={"auto"}
                  >
                    {"Email address*"}
                  </div>
                </div>
                <div
                  className={
                    "framer-form-text-input framer-form-input-wrapper framer-1ybw4bs"
                  }
                >
                  <input
                    type={"email"}
                    required={true}
                    name={"Email"}
                    placeholder={"Your email address"}
                    className={"framer-form-input framer-form-input-empty"}
                    defaultValue={""}
                    aria-label={"Your email address"}
                  />
                </div>
              </label>
              <label
                className={"framer-1yivzzz"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-i5o8hj"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-1s655nz"}
                    data-styles-preset={"t9lAJ3Ue_"}
                    dir={"auto"}
                  >
                    {"Phone"}
                  </div>
                </div>
                <div
                  className={
                    "framer-form-text-input framer-form-input-wrapper framer-uoser2"
                  }
                >
                  <input
                    type={"tel"}
                    name={"Phone Number"}
                    placeholder={"Your phone number"}
                    className={"framer-form-input framer-form-input-empty"}
                    defaultValue={""}
                    aria-label={"Your phone number"}
                  />
                </div>
              </label>
              <label
                className={"framer-162fzf2"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-1xjr41m"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-1s655nz"}
                    data-styles-preset={"t9lAJ3Ue_"}
                    dir={"auto"}
                  >
                    {"Message*"}
                  </div>
                </div>
                <div
                  className={
                    "framer-form-text-input framer-form-input-wrapper framer-d1dmm8 framer-form-textarea-input-type"
                  }
                >
                  <textarea
                    name={"Message"}
                    placeholder={"Write your message"}
                    className={"framer-form-input"}
                  ></textarea>
                </div>
              </label>
              <div
                className={"framer-1mvvs4a"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div
                  className={"framer-5arw4t"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-3ukeo9"}
                    data-styles-preset={"VYMYYWWiN"}
                    dir={"auto"}
                    style={s({
                      "--framer-text-color":
                        "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                    })}
                  >
                    {"By submitting, you agree to our "}
                  </div>
                </div>
                <div
                  className={"framer-1bl2dj2"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-3ukeo9"}
                    data-styles-preset={"VYMYYWWiN"}
                    dir={"auto"}
                    style={s({
                      "--framer-text-color":
                        "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                    })}
                  >
                    <a
                      className={"framer-text framer-styles-preset-zu52uh"}
                      data-styles-preset={"inL9Do47S"}
                      href={"/contact"}
                    >
                      {"Terms"}
                    </a>
                  </div>
                </div>
                <div
                  className={"framer-1x6vo5a"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-3ukeo9"}
                    data-styles-preset={"VYMYYWWiN"}
                    dir={"auto"}
                    style={s({
                      "--framer-text-color":
                        "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                    })}
                  >
                    {" and "}
                  </div>
                </div>
                <div
                  className={"framer-1isf8eb"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-3ukeo9"}
                    data-styles-preset={"VYMYYWWiN"}
                    dir={"auto"}
                    style={s({
                      "--framer-text-color":
                        "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                    })}
                  >
                    <a
                      className={"framer-text framer-styles-preset-zu52uh"}
                      data-styles-preset={"inL9Do47S"}
                      href={"/contact"}
                    >
                      {"Privacy Policy"}
                    </a>
                  </div>
                </div>
              </div>
              <div
                className={"framer-953viq"}
                style={s({ opacity: "1", transform: "none" })}
              >
                <div className={"framer-1lgbugq-container"}>
                  <ActionButton type="submit">Submit</ActionButton>
                </div>
              </div>
            </ContactForm>
          </div>
          <div className={"framer-91puyp"}>
            <div className={"framer-11czk9u"}>
              <div className={"framer-114agmn"} data-border={"true"}>
                <div
                  className={"framer-540gl0"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-r38csd"}
                    data-styles-preset={"FvnBxoXTt"}
                    dir={"auto"}
                    style={s({
                      "--framer-text-color":
                        "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                    })}
                  >
                    {"Our team:"}
                  </div>
                </div>
                <div
                  className={"framer-17pn79j"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-1j93u46"}
                    data-styles-preset={"BIWXdQaZF"}
                    dir={"auto"}
                  >
                    {"Contact our team"}
                  </div>
                </div>
              </div>
              <div className={"framer-1ifkduj"} data-border={"true"}>
                <div
                  className={"framer-12vi47c"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-r38csd"}
                    data-styles-preset={"FvnBxoXTt"}
                    dir={"auto"}
                    style={s({
                      "--framer-text-color":
                        "var(--token-f5126683-234f-4ba6-82e7-c38e109c9777, rgb(100, 100, 100))",
                    })}
                  >
                    {"Enquiries:"}
                  </div>
                </div>
                <div
                  className={"framer-1ufssd3"}
                  style={s({ transform: "none" })}
                >
                  <div
                    className={"framer-text framer-styles-preset-1j93u46"}
                    data-styles-preset={"BIWXdQaZF"}
                    dir={"auto"}
                  >
                    {"Let’s connect"}
                  </div>
                </div>
              </div>
            </div>
            <div
              className={"framer-kucxl3"}
              data-framer-name={"Houston & Southeast Texas XAG Properties"}
              style={s({ transform: "none" })}
            >
              <p
                className={"framer-text framer-styles-preset-1x7suml"}
                data-styles-preset={"e0gGkRtwL"}
                dir={"auto"}
              >
                {"Houston & Southeast Texas"}
                <br className={"framer-text"} />
                {"XAG Properties"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

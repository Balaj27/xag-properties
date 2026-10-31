/**
 * One-time migration tool. Converts inspected Framer DOM into editable TSX.
 * The application never reads or injects the source HTML at runtime.
 */
import fs from "node:fs";
import path from "node:path";
import { load } from "cheerio";
import postcss from "postcss";
import { cleanImports } from "./clean-imports.mjs";

const pages = ["home", "about", "properties", "team", "blog", "contact"];
const documents = new Map(
  pages.map((page) => [
    page,
    load(fs.readFileSync(`inspo/${page}.html`, "utf8")),
  ]),
);
const repairs = JSON.parse(
  fs.readFileSync("scripts/template-repairs.json", "utf8"),
);
for (const $ of documents.values()) {
  $("img:not([src])").each((_, node) => {
    const image = repairs.images[$(node).attr("alt")];
    if (image) $(node).attr({ src: image.src, srcset: image.srcSet });
  });
}
for (const image of repairs.aboutImages ?? [])
  documents.get("about")(image.selector).attr("src", image.src);
const voidTags = new Set(
  "area base br col embed hr img input link meta param source track wbr".split(
    " ",
  ),
);
const booleans = new Set(
  "required disabled multiple autoFocus hidden controls loop muted autoPlay playsInline readOnly selected checked default".split(
    " ",
  ),
);
const attributes = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  srcset: "srcSet",
  crossorigin: "crossOrigin",
  autoplay: "autoPlay",
  playsinline: "playsInline",
  readonly: "readOnly",
  autocomplete: "autoComplete",
  maxlength: "maxLength",
  minlength: "minLength",
  spellcheck: "spellCheck",
  allowfullscreen: "allowFullScreen",
  fetchpriority: "fetchPriority",
  referrerpolicy: "referrerPolicy",
  viewbox: "viewBox",
  preserveaspectratio: "preserveAspectRatio",
  "xlink:href": "href",
  "xml:space": "xmlSpace",
  srcdoc: "srcDoc",
};
const commonComponents = new Map([
  ["framer-YDvEC", "SiteFooter"],
  ["framer-86BvX", "FaqSection"],
  ["framer-6jzxx", "CallToAction"],
  ["framer-1yRlV", "BlogPreview"],
]);
const propertyBySlug = new Map();
for (const $ of documents.values()) {
  $("a.framer-S8etY").each((_, node) => {
    const card = $(node),
      image = card.find("img").first();
    const slug = card.attr("href").split("/").at(-1);
    propertyBySlug.set(slug, {
      slug,
      title: card.find(".framer-1pdkwyx").text().trim(),
      location: card.find(".framer-jcta8o").text().trim(),
      price: card.find(".framer-zd1v2j").text().trim(),
      beds: card.find(".framer-15inaua").text().trim(),
      baths: card.find(".framer-bkxq6p").text().trim(),
      area: card.find(".framer-1bt11ni").text().trim(),
      status: card.find(".framer-r56de9").first().text().trim(),
      image: {
        src: image.attr("src"),
        srcSet: image.attr("srcset"),
        alt: card.find(".framer-1pdkwyx").text().trim(),
      },
    });
  });
}
const imports = `import Link from "next/link";
import { templateStyle as s } from "@/lib/template-style";
import { FaqItem } from "@/components/ui/faq-item";
import { ContactForm } from "@/components/ui/contact-form";
import { BlogFilters, BlogFilterProvider, FilterableBlogCard, LoadMore } from "@/components/ui/blog-filter";
import { PropertyCard } from "@/components/ui/property-card";
import { properties } from "@/data/properties";
import { CarouselProvider, CarouselTrack, CarouselButton } from "@/components/ui/property-carousel";
import { TestimonialProvider, TestimonialText, TestimonialButton } from "@/components/ui/testimonial-slider";
`;
const js = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
const pascal = (text) =>
  text
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join("");
const assetManifest = fs.existsSync("public/template/asset-manifest.json")
  ? JSON.parse(fs.readFileSync("public/template/asset-manifest.json", "utf8"))
  : {};
function write(file, content) {
  for (const [url, local] of Object.entries(assetManifest).sort(
    (a, b) => b[0].length - a[0].length,
  ))
    content = content.split(url).join(local);
  content = cleanImports(content);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}
function styleObject(value) {
  const result = {};
  postcss.parse(`a{${value}}`).first.each((decl) => {
    if (decl.type !== "decl") return;
    const key = decl.prop.startsWith("--")
      ? decl.prop
      : decl.prop
          .replace(/^-ms-/, "ms-")
          .replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    result[key] = decl.value.replace(/\s*!important$/, "");
  });
  // Captured will-change layers are unnecessary without Framer's animation runtime.
  delete result.willChange;
  return result;
}

function serialize(node, $, options = {}) {
  if (
    node.type === "text" &&
    node.data.trim() &&
    $(node).closest(".framer-2AAPY").length
  ) {
    const field = $(node).closest(".framer-1nq4bgp").length
      ? "quote"
      : $(node).closest(".framer-1ebqgn3").length
        ? "name"
        : $(node).closest(".framer-1r55jnj").length
          ? "description"
          : null;
    if (field) return `<TestimonialText field="${field}" />`;
  }
  if (node.type === "text") return node.data.trim() ? `{${js(node.data)}}` : "";
  if (!node.tagName || ["style", "script", "iframe"].includes(node.tagName))
    return "";
  const el = $(node),
    classNames = (el.attr("class") ?? "").split(/\s+/);
  if (el.attr("data-framer-name") === "Spinner") return "";
  if (node.tagName === "input" && el.attr("aria-hidden") === "true") return "";
  if (classNames.includes("framer-6y0wk8")) return "";
  if (el.attr("data-framer-name")?.startsWith("trig-")) return "";
  if (!options.ownRoot && classNames.includes("framer-S8etY")) {
    const slug = el.attr("href").split("/").at(-1);
    return `<PropertyCard property={properties[${js(slug)}]} variant={${js(classNames.includes("framer-v-17m3ms2") ? "grid" : "compact")}} />`;
  }
  for (const [cssClass, name] of commonComponents) {
    if (!options.ownRoot && classNames.includes(cssClass)) return `<${name} />`;
  }
  if (classNames.includes("framer-1b91q")) {
    const question = el.find(".framer-quwxqy").text().trim();
    const answer = el.find(".framer-3qmsxc").text().trim();
    return `<FaqItem question={${js(question)}} answer={${js(answer)}} />`;
  }
  if (el.attr("data-framer-name") === "Blog Category Filter")
    return `<BlogFilters className={${js(el.attr("class"))}} />`;
  let tag = node.tagName;
  let href = el.attr("href");
  if (href?.startsWith("./")) href = "/" + href.slice(2);
  // The supplied exports do not contain these destination pages. Preserve the
  // source destination rather than inventing detail pages or sending users to a 404.
  if (
    href?.startsWith("/") &&
    !pages.some((p) => href === (p === "home" ? "/" : `/${p}`))
  )
    href = `https://prestix.framer.website${href}`;
  if (tag === "a" && href?.startsWith("/")) tag = "Link";
  if (tag === "form") tag = "ContactForm";
  if (classNames.includes("framer--carousel")) tag = "CarouselTrack";
  const carouselDirection =
    el.attr("data-framer-name") === "Prev"
      ? "previous"
      : el.attr("data-framer-name") === "Next"
        ? "next"
        : null;
  if (carouselDirection)
    tag = el.closest(".framer-2AAPY").length
      ? "TestimonialButton"
      : "CarouselButton";
  const blogCategory = classNames.includes("framer-m8gdda-container")
    ? el.find('[data-framer-name="Category"]').first().text().trim()
    : "";
  if (blogCategory) tag = "FilterableBlogCard";
  const loadMore = tag === "button" && el.text().trim() === "Load more";
  if (loadMore) tag = "LoadMore";
  const props = [];
  if (carouselDirection) props.push(`direction="${carouselDirection}"`);
  if (blogCategory) props.push(`category={${js(blogCategory)}}`);
  for (const [key, raw] of Object.entries(node.attribs ?? {})) {
    if (
      key.startsWith("on") ||
      [
        "parentsize",
        "_constraints",
        "rotation",
        "shadows",
        "data-framer-page-link-current",
        "data-highlight",
        "data-framer-appear-id",
      ].includes(key) ||
      key.startsWith("data-code-") ||
      key.startsWith("data-carousel-") ||
      key === "data-framer-component-type"
    )
      continue;
    if (tag === "ContactForm" && key !== "class") continue;
    if (carouselDirection && key !== "class") continue;
    if (loadMore && key !== "class") continue;
    let prop = attributes[key] ?? key;
    if (!prop.startsWith("data-") && !prop.startsWith("aria-"))
      prop = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    let value = raw;
    if (key === "href") value = href;
    if (key === "style") {
      const style = styleObject(raw);
      if (tag === "button" && el.attr("type") === "submit")
        style.backgroundColor = "#b8371d";
      if (["prev-carousel", "next-carousel"].includes(el.attr("id"))) {
        style.opacity = "1";
        style.pointerEvents = "auto";
      }
      const hiddenTagline = classNames.some((name) =>
        ["framer-9eww86", "framer-c3pbpz"].includes(name),
      );
      if (
        Number(style.opacity) < 0.01 &&
        !hiddenTagline &&
        (el.text().trim() || el.find("img").length)
      ) {
        style.opacity = "1";
        if (style.transform) style.transform = "none";
      }
      props.push(`style={s(${js(style)})}`);
      continue;
    }
    if (key === "value" && ["input", "textarea", "select"].includes(tag))
      prop = "defaultValue";
    if (key === "selected") continue;
    if (key === "tabindex") continue;
    if (key === "aria-hidden" && el.closest(".framer--carousel").length)
      continue;
    if (
      key === "name" &&
      !["input", "textarea", "select", "button"].includes(tag)
    )
      continue;
    if (
      key === "class" &&
      (classNames.includes("ssr-variant") ||
        classNames.includes("framer-15kf4yl"))
    )
      value = value
        .replace(/\bhidden-[\w-]+/g, "")
        .replace(/\s+/g, " ")
        .trim();
    if (booleans.has(prop)) props.push(`${prop}={${value !== "false"}}`);
    else props.push(`${prop}={${js(value)}}`);
  }
  if (tag === "Link") props.push("prefetch={false}");
  if (
    ["a", "Link"].includes(tag) &&
    !el.text().trim() &&
    !el.find("img").length &&
    !el.attr("aria-label")
  ) {
    const title = el.parent().find("h2,h3").first().text().trim();
    if (title) props.push(`aria-label={${js(`Read ${title}`)}}`);
  }
  if (tag === "input" && el.attr("placeholder") && !el.attr("aria-label"))
    props.push(`aria-label={${js(el.attr("placeholder"))}}`);
  if (tag === "main") props.push('id="main-content"');
  const attrs = props.length ? " " + props.join(" ") : "";
  if (voidTags.has(tag)) return `<${tag}${attrs} />`;
  return `<${tag}${attrs}>${(node.children ?? []).map((child) => serialize(child, $, {})).join("\n")}</${tag}>`;
}

// Share the original fonts and reset once; keep route-specific rules isolated.
const home = documents.get("home");
const testimonials = ["home", "about", "contact"].map((page) => {
  const $ = documents.get(page),
    section = $(
      '[data-framer-name="Testimonial"],[data-framer-name="Testimonials"]',
    ).first();
  return Object.fromEntries(
    ["Quote", "Name", "Description"].map((field) => [
      field.toLowerCase(),
      section.find(`[data-framer-name="${field}"]`).first().text().trim(),
    ]),
  );
});
write(
  "src/data/testimonials.ts",
  `export const testimonials = ${JSON.stringify(testimonials, null, 2)} as const;\n`,
);
write(
  "src/data/properties.ts",
  `export interface Property {\nslug: string; title: string; location: string; price: string; beds: string; baths: string; area: string; status: string; image: { src: string; srcSet: string; alt: string };\n}\n\nexport const properties: Record<string, Property> = ${JSON.stringify(Object.fromEntries(propertyBySlug), null, 2)};\n`,
);
const propertyTemplate = home("a.framer-S8etY").first();
const firstProperty = propertyBySlug.get(
  propertyTemplate.attr("href").split("/").at(-1),
);
let propertyMarkup = serialize(propertyTemplate[0], home, { ownRoot: true });
for (const field of [
  "title",
  "location",
  "price",
  "beds",
  "baths",
  "area",
  "status",
]) {
  propertyMarkup = propertyMarkup
    .split(`{${js(firstProperty[field])}}`)
    .join(`{property.${field}}`);
}
for (const [attr, field] of [
  ["src", "src"],
  ["srcSet", "srcSet"],
]) {
  propertyMarkup = propertyMarkup.replace(
    new RegExp(`${attr}=\\{[^}]+\\}`),
    `${attr}={property.image.${field}}`,
  );
}
propertyMarkup = propertyMarkup.replace(
  /alt=\{[^}]+\}/,
  "alt={property.image.alt}",
);
propertyMarkup = propertyMarkup.replace(
  /href=\{[^}]+\}/,
  "href={`https://prestix.framer.website/properties/${property.slug}`}",
);
propertyMarkup = propertyMarkup.replace(
  /className=\{[^}]+\}/,
  'className={`framer-S8etY framer-SastG framer-Xa0yN framer-TaQF5 framer-J28WP framer-EczYv framer-g53twu ${variant === "grid" ? "framer-v-1uuyp5a framer-v-17m3ms2" : "framer-v-g53twu"} framer-17jzurj`}',
);
propertyMarkup = propertyMarkup.replace(
  /sizes=\{[^}]+\}/,
  'sizes={variant === "grid" ? "(min-width: 768px) 65vw, 100vw" : "(min-width: 768px) 30vw, 85vw"}',
);
propertyMarkup = propertyMarkup
  .replace(/<h3\b/g, "<Heading")
  .replaceAll("</h3>", "</Heading>");
write(
  "src/components/ui/property-card.tsx",
  `import type { Property } from "@/data/properties";\nimport { templateStyle as s } from "@/lib/template-style";\n\nexport function PropertyCard({ property, variant = "grid" }: { property: Property; variant?: "grid" | "compact" }) {\nconst Heading = variant === "grid" ? "h2" : "h3";\nreturn (${propertyMarkup});\n}\n`,
);
write("public/template/fonts.css", home("style[data-framer-font-css]").text());
const sharedImports = [...commonComponents.values()]
  .map((name) => `import { ${name} } from "@/components/sections/${name}";`)
  .join("\n");
for (const [cssClass, name] of commonComponents) {
  const el = home(`.${cssClass}`).first();
  write(
    `src/components/sections/${name}.tsx`,
    `${imports}\n${[...commonComponents.values()]
      .filter((n) => n !== name)
      .map((n) => `import { ${n} } from "./${n}";`)
      .join(
        "\n",
      )}\n\nexport function ${name}() {\nreturn (${serialize(el[0], home, { ownRoot: true })});\n}\n`,
  );
}

for (const [page, $] of documents) {
  const scope = `[data-template-page="${page}"]`;
  const mobileVariants = new Set();
  $("[data-framer-name]").each((_, node) => {
    if (/mobile|phone/i.test($(node).attr("data-framer-name"))) {
      for (const cls of ($(node).attr("class") ?? "").split(/\s+/))
        if (cls.startsWith("framer-v-")) mobileVariants.add(cls);
    }
  });
  const root = postcss.parse($("style[data-framer-css-ssr-minified]").text());
  const rules = [];
  root.walkRules((rule) => {
    if (rule.parent.type !== "atrule" || !/keyframes$/.test(rule.parent.name))
      rules.push(rule);
  });
  for (const rule of rules) {
    const normal = [],
      mobile = [];
    for (const selector of rule.selectors) {
      const scoped = selector
        .replace(/:root/g, scope)
        .replace(/(^|[\s,>+~])(html|body)(?=[:\s.#\[>+~]|$)/g, `$1${scope}`);
      const result = scoped.includes(scope)
        ? scoped
        : `:where(${scope}) ${scoped}`;
      (Array.from(mobileVariants).some((cls) => selector.includes(`.${cls}`))
        ? mobile
        : normal
      ).push(result);
    }
    if (mobile.length) {
      const clone = rule.clone({ selector: mobile.join(",") });
      const media = postcss.atRule({
        name: "media",
        params: "(max-width: 767.98px)",
      });
      media.append(clone);
      rule.before(media);
    }
    if (normal.length) rule.selector = normal.join(",");
    else rule.remove();
  }
  const breakpoints = JSON.parse(
    $("#main").attr("data-framer-hydrate-v2"),
  ).breakpoints;
  const visibility = breakpoints
    .map(
      ({ hash, mediaQuery }) =>
        `@media ${mediaQuery}{${scope} .hidden-${hash}{display:none!important}}`,
    )
    .join("\n");
  write(`public/template/${page}.css`, root.toString() + "\n" + visibility);
  const main = $("main").first();
  const sections = [],
    usedNames = new Set();
  main.children().each((index, node) => {
    if (node.tagName === "style") return;
    const el = $(node);
    let name = pascal(
      el.attr("data-framer-name") ||
        (el.find(".framer-86BvX").length
          ? "FrequentlyAskedQuestions"
          : el.find(".framer-6jzxx").length
            ? "ClosingSection"
            : el.find(".framer-1yRlV").length
              ? "LatestArticles"
              : `Section${index + 1}`),
    );
    if (usedNames.has(name)) name += index;
    usedNames.add(name);
    sections.push(name);
    let markup = serialize(node, $);
    if (markup.includes("<TestimonialText"))
      markup = `<TestimonialProvider>${markup}</TestimonialProvider>`;
    write(
      `src/components/pages/${page}/${name}.tsx`,
      `${imports}\n${sharedImports}\n\nexport function ${name}() {\nreturn (${markup.includes("<CarouselTrack") ? `<CarouselProvider>${markup}</CarouselProvider>` : markup});\n}\n`,
    );
  });
  const content = main.parent();
  const shell = $("#main > [data-layout-template]").first();
  const title = {
    home: "Real Estate",
    about: "About",
    properties: "Properties",
    team: "Our Team",
    blog: "Insights & Resources",
    contact: "Contact",
  }[page];
  const isLight = ["properties", "team", "contact"].includes(page);
  const svgTemplates = $("#svg-templates").first();
  write(
    `src/components/pages/${page}/page-view.tsx`,
    `${imports}\nimport { SiteHeader } from "@/components/layout/site-header";\nimport { SiteFooter } from "@/components/sections/SiteFooter";\n${sections.map((name) => `import { ${name} } from "./${name}";`).join("\n")}\n\nexport function PageView() {\nreturn <BlogFilterProvider><div data-template-page="${page}">\n<link rel="stylesheet" href="/template/fonts.css" precedence="fonts" />\n<link rel="stylesheet" href="/template/${page}.css" precedence="template" />\n<div id="main"><div className={${js(shell.attr("class"))}} style={{ minHeight: "100vh", width: "100%" }}>\n<SiteHeader light={${isLight}} />\n<div className={${js(content.attr("class"))}} style={{ width: "100%" }}>\n<main id="main-content" className={${js(main.attr("class"))}}>\n${sections.map((name) => `<${name} />`).join("\n")}\n</main></div>\n<SiteFooter />\n</div></div>\n${svgTemplates.length ? serialize(svgTemplates[0], $) : ""}\n</div></BlogFilterProvider>;\n}\n`,
  );
  const route = page === "home" ? "src/app" : `src/app/${page}`;
  write(
    `${route}/page.tsx`,
    `import type { Metadata } from "next";\nimport { PageView } from "@/components/pages/${page}/page-view";\n\nexport const metadata: Metadata = { title: ${js(title)}, description: ${js($("meta[name=description]").attr("content") || "")} };\n\nexport default function Page() { return <PageView />; }\n`,
  );
}
console.log(
  "Converted six HTML templates to native React sections and Next.js routes.",
);

import { team } from "@/data/team";

const string = (label: string, name: string, extra = {}) => ({
  label,
  name,
  widget: "string",
  ...extra,
});
const text = (label: string, name: string, extra = {}) => ({
  label,
  name,
  widget: "text",
  ...extra,
});
const list = (label: string, name: string, field: object, extra = {}) => ({
  label,
  name,
  widget: "list",
  field,
  required: false,
  ...extra,
});
const people = team.map((person) => ({
  label: person.name,
  value: person.slug,
}));
const seoFields = [
  string("SEO title", "seoTitle", {
    required: false,
    hint: "Leave blank to use the page title.",
  }),
  text("SEO description", "seoDescription", {
    required: false,
    pattern: ["^.{0,160}$", "Use up to 160 characters."],
  }),
];
const common = [
  string("Title", "title"),
  string("URL slug", "slug", {
    pattern: [
      "^[a-z0-9]+(?:-[a-z0-9]+)*$",
      "Use lowercase words separated by hyphens.",
    ],
    hint: "Keep existing slugs unchanged to preserve shared links.",
  }),
  {
    label: "Visible on website",
    name: "published",
    widget: "boolean",
    default: false,
  },
  {
    label: "Display order",
    name: "order",
    widget: "number",
    value_type: "int",
    default: 100,
    hint: "Smaller numbers appear first.",
  },
];

export function decapConfig(origin: string, local: boolean) {
  return {
    load_config_file: false,
    backend: {
      name: "github",
      repo: process.env.CMS_GITHUB_REPO || "Balaj27/xag-properties",
      branch: process.env.CMS_GITHUB_BRANCH || "main",
      base_url: origin,
      auth_endpoint: "api/cms/auth",
    },
    ...(local
      ? {
          local_backend: {
            url: "http://127.0.0.1:8081/api/v1",
            allowed_hosts: ["127.0.0.1", "localhost"],
          },
        }
      : {}),
    media_folder: "public/uploads",
    public_folder: "/uploads",
    site_url: origin,
    display_url: origin,
    logo_url: `${origin}/assets/brand/xag-symbol.svg`,
    collections: [
      {
        name: "properties",
        label: "Properties",
        label_singular: "Property",
        folder: "content/properties",
        create: true,
        delete: true,
        format: "json",
        extension: "json",
        identifier_field: "slug",
        slug: "{{slug}}",
        preview_path: "properties/{{slug}}",
        summary: "{{title}} · {{type}} · {{city}}",
        sortable_fields: ["order", "title", "type"],
        fields: [
          ...common,
          string("Street address", "address"),
          string("City / market", "city"),
          {
            label: "Property type",
            name: "type",
            widget: "select",
            options: [
              "Retail",
              "Office",
              "Land",
              "Industrial",
              "Mixed Use",
              "Residential",
            ],
            default: "Retail",
          },
          {
            label: "Availability",
            name: "availability",
            widget: "select",
            options: ["For Sale", "For Lease"],
            default: "For Lease",
          },
          string("Area", "area", { hint: "For example: 2,400 SF or 12.5 AC." }),
          string("Price / lease rate", "price", { default: "Upon request" }),
          { label: "Featured image", name: "image", widget: "image" },
          list("Gallery photos", "gallery", {
            label: "Photo",
            name: "photo",
            widget: "image",
          }),
          {
            label: "Property brochure PDF",
            name: "brochureUrl",
            widget: "file",
            required: false,
            hint: "Upload the final PDF, or leave empty to hide the download section.",
          },
          {
            label: "Listing brokers",
            name: "brokerSlugs",
            widget: "select",
            multiple: true,
            options: people,
            default: ["nathaliah-naipaul"],
          },
          {
            label: "Show on properties page and map",
            name: "showOnMap",
            widget: "boolean",
            default: true,
          },
          {
            label: "Latitude",
            name: "latitude",
            widget: "number",
            value_type: "float",
            min: -90,
            max: 90,
            required: false,
            hint: "Required for map listings. Example: 29.7604.",
          },
          {
            label: "Longitude",
            name: "longitude",
            widget: "number",
            value_type: "float",
            min: -180,
            max: 180,
            required: false,
            hint: "Required for map listings. Example: -95.3698.",
          },
          {
            label: "Feature on home page",
            name: "featured",
            widget: "boolean",
            default: false,
          },
          {
            label: "Home page spotlight",
            name: "spotlight",
            widget: "boolean",
            default: false,
            hint: "If more than one is selected, the first by display order is shown.",
          },
          text("Introduction", "introduction"),
          list("Description paragraphs", "description", {
            label: "Paragraph",
            name: "paragraph",
            widget: "text",
          }),
          list("Property highlights", "highlights", {
            label: "Highlight",
            name: "highlight",
            widget: "string",
          }),
          {
            label: "Additional property facts",
            hint: "Area, type, status, address, market and pricing are filled automatically.",
            name: "facts",
            widget: "list",
            required: false,
            summary: "{{fields.label}}: {{fields.value}}",
            fields: [string("Label", "label"), string("Value", "value")],
          },
          string("Bedrooms (residential only)", "bedrooms", {
            required: false,
          }),
          string("Bathrooms (residential only)", "bathrooms", {
            required: false,
          }),
          ...seoFields,
        ],
      },
      {
        name: "articles",
        label: "News Room",
        label_singular: "Article",
        folder: "content/articles",
        create: true,
        delete: true,
        format: "json",
        extension: "json",
        identifier_field: "slug",
        slug: "{{slug}}",
        preview_path: "blog/{{slug}}",
        summary: "{{title}} · {{category}}",
        sortable_fields: ["order", "title"],
        fields: [
          ...common,
          string("Category", "category", { default: "Company News" }),
          text("Article summary", "excerpt"),
          { label: "Cover image", name: "image", widget: "image" },
          string("Image description", "imageAlt"),
          {
            label: "Author",
            name: "authorSlug",
            widget: "select",
            options: people,
            default: "nathaliah-naipaul",
          },
          {
            label: "Featured in News Room hero",
            name: "featured",
            widget: "boolean",
            default: false,
            hint: "If more than one is selected, the first by display order is shown.",
          },
          {
            label: "Article sections",
            name: "sections",
            widget: "list",
            min: 1,
            summary: "{{fields.heading}}",
            fields: [
              string("Section heading", "heading"),
              list(
                "Paragraphs",
                "paragraphs",
                { label: "Paragraph", name: "paragraph", widget: "text" },
                { required: true, min: 1 },
              ),
              list("Bullet points (optional)", "points", {
                label: "Bullet point",
                name: "point",
                widget: "text",
              }),
            ],
          },
          ...seoFields,
        ],
      },
    ],
  };
}

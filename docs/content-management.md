# XAG Properties content management

The free, open-source Decap editor is available at `/admin`. Content is stored in this Git repository; there is no CMS database or CMS subscription.

## Edit locally now

1. Keep the website running with `npm run dev`.
2. In another terminal, run `npm run cms:local`.
3. Open <http://127.0.0.1:3000/admin> and choose **Login**. This is a local filesystem session, so it does not need a GitHub login.
4. Edit **Properties** or **News Room**, then choose **Publish → Publish now**.
5. Local saves update the content files and regenerate the website content module. Refresh the website to see the change. Local changes do not push to GitHub.

The helper binds only to `127.0.0.1:8081` and accepts the configured local website origin. If your dev server uses another port, set `CMS_LOCAL_ORIGIN` to that loopback origin before starting it. Do not deploy the local helper.

## Activate live GitHub sign-in

Use one stable public website address, such as your production Vercel project domain. It must match the address used to open the admin dashboard.

1. In [GitHub Developer Settings](https://github.com/settings/developers), create an **OAuth App**.
2. Set the homepage to your public website origin, for example `https://xag-properties.vercel.app`.
3. Set its authorization callback URL to `https://xag-properties.vercel.app/api/cms/callback`.
4. Add these environment variables in Vercel, then redeploy:

| Variable                   | Value                                                          |
| -------------------------- | -------------------------------------------------------------- |
| `CMS_SITE_URL`             | `https://xag-properties.vercel.app` (origin only, no `/admin`) |
| `CMS_GITHUB_CLIENT_ID`     | OAuth App client ID                                            |
| `CMS_GITHUB_CLIENT_SECRET` | OAuth App client secret; server-only                           |
| `CMS_GITHUB_REPO`          | `Balaj27/xag-properties`                                       |
| `CMS_GITHUB_BRANCH`        | `main`                                                         |
| `NEXT_PUBLIC_SITE_URL`     | The website's final public origin for SEO and social images    |

Never put the client secret in Git, a `NEXT_PUBLIC_` variable, or the browser configuration. The OAuth App account setup cannot be completed by code alone. Each editor needs GitHub write access to the repository. The login checks repository permissions before returning an editor token.

Open `https://xag-properties.vercel.app/admin` and choose **Login with GitHub**. Keep the Vercel Git integration connected to this repository and the configured publishing branch. Publishing writes a commit to that branch; Vercel builds the change before it becomes visible. Branch protection may require a different publishing workflow.

## Properties

- Create or edit a property, its address, area, type, availability, price and photo gallery.
- Choose one or more listing brokers; the first is shown as the primary broker on the property page. Assigned listings also appear on each selected broker's profile.
- Enable **Show on properties page and map** and enter latitude and longitude for map listings.
- Use **Feature on home page** for the home carousel. **Home page spotlight** selects the home spotlight; when several are marked, the first by display order wins.
- Upload a PDF in **Property brochure PDF**. The property page downloads it under a property-specific filename. Remove the PDF to hide that section.
- Core property facts are generated from the fields above; use additional facts for information such as zoning or parking.
- Keep an existing URL slug unchanged unless you intend to change its public URL.

## News Room

Create an article with a cover image, category, summary, author and content sections. Each section supports a heading, paragraphs and optional bullet points. Categories, the News Room hero and the home article preview are generated from this collection. The first article marked as featured becomes the News Room hero; otherwise the first article is used.

## Visibility, uploads and SEO

- **Visible on website** controls whether an entry appears in public listings, detail routes and the sitemap. New entries start with this switched off. This does not make content in a public Git repository private.
- **Display order** sorts entries; smaller numbers appear first.
- Optional SEO title and description fields override the default metadata. The shared social preview remains the XAG image.
- Uploads are committed under `public/uploads` and served as `/uploads/...`. Keep images compressed and PDFs reasonably sized for Git-based publishing.
- Files live under `content/properties` and `content/articles`. `src/data/content.generated.ts` is generated automatically; edit the content files through the CMS instead.

## Checks

- `npm run content:check` validates slugs, images, PDFs, authors, brokers and map coordinates.
- `npm run test:cms` verifies OAuth state/PKCE, repository permissions and popup token delivery.
- `npm run build` validates the content and generates the published pages.

The admin page is excluded from indexing. OAuth credentials remain server-side; the local editing proxy is separate from production.

References: [Decap GitHub backend](https://decapcms.org/docs/github-backend/), [local editing](https://decapcms.org/docs/decap-proxy/), [GitHub OAuth](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps).

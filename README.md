# tasneemalmichael.com

The personal website of Tasneem Al-Michael. It is an [Astro](https://astro.build) site hosted on Vercel, with content edited through [Keystatic](https://keystatic.com).

## Editing the site

1. Go to [tasneemalmichael.com/keystatic](https://tasneemalmichael.com/keystatic) and sign in with Keystatic Cloud.
2. Choose the `main` branch, which is the live site.
3. Open a section, make the change and click **Save**.
4. Wait a few minutes for Vercel to publish it, then refresh the site.

| To change | Open |
|---|---|
| Name, introduction and portrait | Hero Section |
| Biography and speaking photo | About / Bio |
| Jobs, fellowships and board roles | Roles & Positions |
| Degrees and programs | Education |
| Articles, interviews and published work | Publications & Media |
| Social profiles | Social Links |
| Contact email and phone | Contact Information |
| Search title, description and sharing image | Site Settings |

- **Order:** lower Display Order numbers appear first.
- **Role dates:** use `YYYY-MM`, such as `2025-06`.
- **Photos:** use a JPG or PNG under about 1 MB. The sharing image should be 1200 x 630 pixels.
- **Privacy:** this repository is public, including its edit history. Only add content that can be public.

If a change doesn't appear, check the latest deployment in Vercel. A failed deployment leaves the previous version of the site up.

## Development

The site is in `web/`, which is also the Root Directory in Vercel. Use Node 24.

```sh
cd web
npm install
npm run dev     # http://localhost:4321, with the editor at /keystatic
npm run build
```

Content is stored in `web/src/content/` and images in `web/public/images/`. Running locally, the editor writes to these files directly. The live editor uses the Keystatic Cloud project named in `web/keystatic.config.ts`.

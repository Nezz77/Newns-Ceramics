# Chris Newns Ceramics

A Next.js portfolio and enquiry website featuring utilitarian ware and ceramic houses. The current catalogue and studio photography are **illustrative placeholders**, not verified work by Chris Newns. The supplied brand logo and doodle artwork are used throughout.

## Run locally

Use Node.js 20.9 or newer and npm. From the project folder:

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Edit content
- `src/data/ceramics.ts`: collection catalogue, categories, descriptions, photo paths, optional materials, dimensions and availability. Add confirmed photographs to `public/images/ceramics`; replace illustrative entries, set isPlaceholder to false, and revise visible preview notices before launch.
- `src/data/site.ts`: verified studio and social details.
- `src/app/about/page.tsx`: artist biography, process and studio.
- `src/app/privacy/page.tsx`: draft privacy policy, requires owner review.
- `src/app/globals.css`: design system and layouts.
- Original branding: `public/images/branding`.

The photographs in the preview are generated examples, not the artist's portfolio.

## Enquiry delivery
Configure the following environment variables locally and in Vercel:
- RESEND_API_KEY: server-only Resend API key
- CONTACT_EMAIL: the recipient email
- FROM_EMAIL: a verified Resend sender
- NEXT_PUBLIC_SITE_URL: final HTTPS website origin, e.g. https://your-domain.example
- SITE_INDEXABLE: leave false for staging; set true only after final content approval.

The API validates submissions server-side, limits payload length, checks origin and uses a honeypot. It returns an explicit error if email delivery is not configured and only reports success when Resend accepts the message. Before public launch, consider a persistent rate limiter or CAPTCHA based on traffic needs, and send a delivery test using your own configured account.

## Quality checks
```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

## Vercel deployment

The Vercel project `newns-ceramics` tracks the `main` branch of [Nezz77/Newns-Ceramics](https://github.com/Nezz77/Newns-Ceramics). Push changes to `main` to trigger a production build. Vercel publishes successful builds at [newns-ceramics.vercel.app](https://newns-ceramics.vercel.app).

Check the commit SHA and build status in [Vercel Deployments](https://vercel.com/nezz77/newns-ceramics/deployments). Keep production credentials in Vercel environment variables and local credentials in the ignored `.env.local` file.

To repeat the automated smoke tests, start the production server and run `npm run test:http`. For browser tests, run `npx playwright install chromium` followed by `npm run test:browser`; optionally set `CHROMIUM_PATH` to an existing compatible executable. 

# PriceVS storefront

This Next.js project renders the storefront and reads the catalog through the standalone PriceVS CMS API. It has no Supabase dependency or database credentials.

## Run locally

1. Use Node.js 22 or newer and run `npm ci` in this directory.
2. Copy `.env.example` to `.env.local`. Set `PRICEVS_CMS_URL=http://127.0.0.1:3001` and set `PRICEVS_CMS_TOKEN` to the value configured in the CMS.
3. Run `npm run dev` and open http://localhost:3000. Start the CMS from its own project directory. In this local setup that is D:\pricevs-cms.

Without a CMS URL, the storefront can render a standalone sample preview. When a CMS URL is configured, catalog reads and storefront submissions go through the CMS API. Keep the API token server-side.

## Deploy

Deploy this project independently of the CMS with `npm run build` and `npm start`. Set an HTTPS CMS URL reachable from the build and runtime environments. Start the CMS before building because Next.js pre-renders some catalog pages. Configure `AMAZON_ASSOCIATE_TAG` here for affiliate redirects if needed.

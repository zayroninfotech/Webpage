# Zayron Green Energy

Use Python 3.11+ and Node 24 with npm. From the parent directory run `python zayron.py`. Internet access is required on first installation. Save the generated password privately. Open http://127.0.0.1:4179 and /admin. Stop with Ctrl+C. To issue a new password stop the server and run `python zayron.py --reset-password`. Use --setup to build without starting.

The launcher extracts only once. Edit the extracted source directly. In this directory run npm ci, npm run build and npm start. For hot reload run npm run dev in a second terminal. The Vite proxy uses port 4179. Local MongoDB runs on loopback with data in .data. Use only for development on a trusted computer. Do not commit .env or .data.

## Production
Configure .env using .env.example and the launcher-generated JWT secret and scrypt hash. Set NODE_ENV=production, SITE_URL to your HTTPS origin without trailing slash and MONGO_URI to an authenticated database with backups. Run npm ci and npm run build, then supervise npm start as an unprivileged service behind a TLS reverse proxy to 127.0.0.1:4179. Use TRUST_PROXY=1 only with one trusted proxy that overwrites forwarded headers. Run a single instance because sessions and rate limits are in memory. Sessions expire after one hour or restart.

Set SMTP_URL, MAIL_FROM and NOTIFY_TO for enquiry alerts. Test delivery before launch. Subscriptions are recorded for export. Campaign delivery is external. Add verified contact information and HTTPS social profiles in Admin under company. An address activates the map. Configure GA_ID and SEARCH_TOKEN when ready and submit /sitemap.xml. Review privacy disclosures, analytics consent, retention and editorial content before public launch.

## Content
The opening project is proposed and its capacity is unknown. The three editorial articles are starter content. The landscape images and equipment models are illustrative and do not document company facilities. Inter and Plus Jakarta Sans are bundled through Fontsource. The full company logo is in public/zayron-logo.jpg.

## API
GET /api/site returns public content. POST /api/enquiries accepts type and email plus name and message for non-newsletter submissions and location for landowners. POST /api/login accepts password. Use the returned bearer token for GET /api/enquiries, PATCH /api/enquiries/:id, GET /api/export, PUT /api/company, POST /api/projects or /api/news, PUT or DELETE by ID, and POST /api/logout. See backend/server.mjs for validation and src/data/site.ts for routes.


## React development
Node 24 runs the Express backend and reads shared TypeScript data directly. Run npm start after building, then npm run dev in a second terminal to preview React at http://localhost:8080. Use npm test for Vitest and npm run build for strict TypeScript checking and Vite output in dist. Restart Express after a production build. Hosting requires a Node process and MongoDB for forms, metadata and administration.

React Router lives in src/App.tsx. Edit the home page in src/pages/Index.tsx, the slideshow and other sections in src/components/home, and navigation in src/components/layout. Shared UI uses the shadcn component pattern and Radix Slot. Tailwind's palette is in tailwind.config.ts. Inter and Plus Jakarta Sans are served locally. Public images use two WebP sizes per photo in public. The original Infotech carousel layout has been adapted to Green Energy.

The local development launcher generates credentials only for a new install or when explicitly reset. The previous .env and local data remain in use if the project has been migrated.

## 3D and video

The homepage landscape at /#energy-in-motion and the rotatable site model use the same white helical vertical-axis turbine from src/lib/helical.js. The landscape has Sunny, Windy and Evening modes, a label toggle and a pause control. Still renders cover devices without WebGL.

The one-minute 1080p concept film in public/zayron.mp4 opens with sound on user request. The muted looping thumbnail uses public/zayron-teaser.mp4. English captions are in public/zayron-en.vtt. Serve MP4 files with byte-range support for seeking. The film uses generated imagery, 3D animation, synthetic English narration and an original instrumental score. Storage is an optional design concept. No project output, installed capacity or operating facility is implied.

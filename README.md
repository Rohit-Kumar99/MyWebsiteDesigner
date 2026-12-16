# MyWebsiteDesigner.US

Responsive MERN website based on the office site's public content and the supplied Toaz design-system reference. Public marketing copy, the portfolio, team details, service offerings, pricing, and AI readiness assessment live in `client/src/data.js` and `client/src/App.jsx`. The client uses React and Vite; the API uses Express and MongoDB.

## Run locally

1. Install Node.js 20 or newer and MongoDB (local or hosted).
2. From this folder, run `npm install`.
3. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI`.
4. To send email notifications for inquiries, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and optionally `CONTACT_FROM` / `CONTACT_TO`.
5. Run `npm run dev`, then open the Vite URL shown in the terminal (normally `http://localhost:5173`).

The client proxies `/api` requests to the Express server on port 5000. The API exposes `GET /api/health` and `POST /api/inquiries`. Inquiry submissions are rate-limited, validated, stored in MongoDB, and emailed when SMTP credentials are present. If MongoDB is not connected, the form returns a setup message with a direct email fallback.

## Production

Run `npm run build` to create the client bundle in `client/dist`. Deploy the client to a static host and the server to a Node host, set `CLIENT_ORIGIN` to the deployed client URL, and configure MongoDB plus SMTP credentials in the server environment. The static client host must route unknown paths back to `index.html` for React Router.

The 5-question assessment is implemented locally, with the three score bands shown on the source site. Privacy and Terms pages are concise working summaries of the public pages; replace them with approved final legal copy before launch. Source claims, package prices, and guarantees should be confirmed by the business before publication.

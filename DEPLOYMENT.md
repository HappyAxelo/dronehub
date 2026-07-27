# Deploying to Netlify

The app is production-ready (`npm run build` passes) and configured for Netlify
via `netlify.toml`. Your Neon database is already provisioned and seeded, so
**no database setup is needed at deploy time** — production points at the same
Neon project. Media (UploadThing) is unchanged too.

The repo is on GitHub at **https://github.com/HappyAxelo/dronehub**, so Netlify
deploys straight from it with auto-deploy on every push.

---

## Deploy from GitHub (recommended)

1. Go to **[app.netlify.com](https://app.netlify.com)** → **Add new site → Import
   an existing project** → **GitHub** → pick **`dronehub`**.
2. Netlify reads `netlify.toml` automatically (build command `npm run build`,
   Next.js runtime plugin, Node 20). Leave the defaults.
3. Open **Add environment variables** and add the three below.
4. Click **Deploy**.

---

## Environment variables to set in Netlify

Set these under **Site configuration → Environment variables** (or during import).
Copy the values from your local `.env.local`.

| Variable            | Value                                              | Notes |
|---------------------|----------------------------------------------------|-------|
| `DATABASE_URL`      | Neon **pooled** connection string                  | Use the *pooled* string for serverless — see below |
| `AUTH_SECRET`       | (same as `.env.local`)                             | Required |
| `UPLOADTHING_TOKEN` | (same as `.env.local`)                             | For media uploads |

Do **not** set `AUTH_URL` on Netlify — the app has `trustHost: true`, so Auth.js
uses the deployment's own domain automatically.

Do **not** set the `SEED_ADMIN_*` variables in production — they're only used by
the local `npm run db:seed` script, and your database is already seeded.

### Use Neon's POOLED connection string in production
Serverless functions open many short-lived connections. In the Neon console →
your project → **Connect**, enable **Connection pooling** and copy that string
(its host contains `-pooler`). Use it for the Netlify `DATABASE_URL`.

---

## After the first production deploy

1. Visit `https://<your-site>.netlify.app` — the site should look identical to local.
2. Log in at `/login` with your admin credentials and confirm the dashboard loads.
3. **Security:** rotate the UploadThing token (dashboard → API Keys → regenerate)
   and update it in Netlify, since the original was shared in plain text.
4. **Change the admin password** — the seeded default (`ChangeMe!2026`) should not
   remain on a public site.

## Future updates
`git push` to `main` — Netlify auto-deploys.

## Schema changes
If you change `src/db/schema.ts`, run locally against the same Neon DB:
```bash
npm run db:generate
npm run db:migrate
```
(Not `db:push` — it needs an interactive terminal.)

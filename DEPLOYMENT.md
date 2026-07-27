# Deploying to Vercel

The app is production-ready (`npm run build` passes). Your Neon database is
already provisioned and seeded, so **no database setup is needed at deploy time** —
production just points at the same Neon project.

You need to run the login/deploy commands yourself (they open a browser to
authenticate with your Vercel account).

---

## Option A — Vercel CLI (fastest, no GitHub needed)

```bash
# 1. Log in (opens browser)
npx vercel login

# 2. First deploy — answer the prompts:
#    Set up and deploy? Yes
#    Which scope? <your account>
#    Link to existing project? No
#    Project name? drone-hub
#    Directory? ./            (just press Enter)
#    Modify settings? No      (Next.js is auto-detected)
npx vercel

# 3. Add the environment variables (see table below), then:
npx vercel --prod
```

## Option B — GitHub + Vercel dashboard (adds auto-deploy on push)

```bash
# create a repo and push (requires: gh auth login)
gh auth login
gh repo create drone-hub --private --source=. --push
```

Then at **vercel.com → Add New → Project → import `drone-hub`**, set the
environment variables below, and click **Deploy**.

---

## Environment variables to set in Vercel

Set these under **Project → Settings → Environment Variables** (or via
`npx vercel env add <NAME> production`). Copy the values from your local
`.env.local`.

| Variable            | Value                                              | Notes |
|---------------------|----------------------------------------------------|-------|
| `DATABASE_URL`      | Neon **pooled** connection string                  | Use the *pooled* string for serverless — see below |
| `AUTH_SECRET`       | (same as `.env.local`)                             | Required |
| `UPLOADTHING_TOKEN` | (same as `.env.local`)                             | For media uploads |

Do **not** set `AUTH_URL` on Vercel — the app has `trustHost: true`, so Auth.js
uses the deployment's own domain automatically.

Do **not** set the `SEED_ADMIN_*` variables in production — they're only used by
the local `npm run db:seed` script, and your database is already seeded.

### Use Neon's POOLED connection string in production
Serverless functions open many short-lived connections. In the Neon console →
your project → **Connect**, enable **Connection pooling** and copy that string
(its host contains `-pooler`). Use it for the Vercel `DATABASE_URL`.

---

## After the first production deploy

1. Visit `https://<your-app>.vercel.app` — the site should look identical to local.
2. Log in at `/login` with your admin credentials and confirm the dashboard loads.
3. **Security:** rotate the UploadThing token (dashboard → API Keys → regenerate)
   and update it in Vercel, since the original was shared in plain text.
4. **Change the admin password** — the seeded default (`ChangeMe!2026`) should not
   remain on a public site.

## Future updates
- **Option A:** re-run `npx vercel --prod`.
- **Option B:** `git push` — Vercel auto-deploys.

## Schema changes
If you change `src/db/schema.ts`, run locally against the same Neon DB:
```bash
npm run db:generate
npm run db:migrate
```
(Not `db:push` — it needs an interactive terminal.)

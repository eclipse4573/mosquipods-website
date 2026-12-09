# MosquiPods website

Next.js 16 + Tailwind 4. Pages: Home, About, Map (`/dashboard`), Report, Request Deployment, Donate (placeholder).

## Run locally

```bash
pnpm install
pnpm dev
```

The site builds and runs with no environment variables. Until Supabase is set up, the Report and
Request forms show a "not switched on yet" message instead of saving.

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you have:

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Saving reports and requests (SQL in `scripts/`) |
| `GEMINI_API_KEY` | Chat widget |
| `BLOB_READ_WRITE_TOKEN` | Photo uploads (Vercel Blob) |

## Deploy on Vercel with your own domain

1. Push this folder to a GitHub repo.
2. On vercel.com choose **Add New, Project**, import the repo and click **Deploy** (no settings need changing).
3. Later, add the variables above under **Project, Settings, Environment Variables** and redeploy.
4. Under **Project, Settings, Domains**, add your domain and set the DNS records Vercel shows you.

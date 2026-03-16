# 99Supports Website (Next.js)

## Local development

1. Install Node.js (recommended) or use the local Node downloaded into the workspace.
2. Install dependencies:

```bash
npm install
```

3. Create an env file:

```bash
cp .env.example .env.local
```

4. Start dev server:

```bash
npm run dev
```

## Leads (forms + admin)

- Repair form: `/repair`
- Contact form: `/contact`
- Admin leads list: `/admin/leads`
- CSV export: `/admin/leads.csv`

### Required env to store leads

- `DATABASE_URL`

### Optional env

- `ADMIN_USER`, `ADMIN_PASSWORD` (protect `/admin/*` with Basic Auth)
- `RESEND_API_KEY`, `LEADS_EMAIL_FROM`, `LEADS_EMAIL_TO` (email notifications)

## Deployment (Vercel)

- Import the `99supports` folder as a Vercel project
- Set the environment variables from `.env.example`
- Connect domain and set canonical host to `www.99supports.com`


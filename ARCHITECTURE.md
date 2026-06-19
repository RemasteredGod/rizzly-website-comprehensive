# Rizzly API — Architecture

## Directory tree

```
.
├── .env              # Environment variables (not committed)
├── .env.example      # Template with placeholder values
├── .gitignore
├── email.js           # HTML email template renderer
├── index.js           # Entry point — Hono HTTP server
├── package.json
└── package-lock.json
```

## Runtime

- **Node.js** v22.22.3
- **Framework:** [Hono](https://hono.dev/) via `@hono/node-server`
- **Module system:** ESM (`"type": "module"`)

## Dependencies

| Package | Purpose |
|---|---|
| `hono` / `@hono/node-server` | HTTP framework + Node adapter |
| `@supabase/supabase-js` | Supabase client (waitlist table) |
| `resend` | Transactional email (welcome email) |
| `nodemailer` | Listed as dep but unused in current source |
| `nanoid` | Short referral code generation |
| `dotenv` | Loads `.env` into `process.env` |

### Scripts

```json
{
  "start": "node index.js"
}
```

## HTTP Routes

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/health` | Health check — returns `{ ok: true }` |
| `GET` | `/api/count` | Returns total waitlist signup count |
| `POST` | `/api/waitlist` | Waitlist signup: validates email, inserts row, sends welcome email, handles referral bumps |

### CORS

Allowed origins: `https://rizzly.live`, `http://localhost:5173`

## Supabase

### Tables accessed

- **`waitlist`** — columns used: `email`, `position`, `ref_code`, `referred_by`, `id`

### RPC functions called

- **`bump_position(code text)`** — bumps the referrer's position when a referred user signs up

## External services

| Service | Usage |
|---|---|
| **Supabase** | Waitlist data storage + `bump_position` RPC |
| **Resend** | Sends the HTML welcome email from `hey@rizzly.live` |

## Environment variables

| Name | Description |
|---|---|
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_KEY` | Supabase service-role key (full access) |
| `RESEND_API_KEY` | Resend API key for sending emails |
| `FROM_EMAIL` | Configured in `.env` but currently hardcoded in source as `hey@rizzly.live` |
| `PORT` | HTTP listen port (production: `3001`) |

## Production deployment

- **PM2 process name:** `rizzly-api`
- **Entry file:** `/home/ashutoshpadhi_tech/rizzly-api/index.js`
- **Working directory:** `/home/ashutoshpadhi_tech/rizzly-api`
- **Port:** `3001`
- **Public hostname:** `api.rizzly.live` (via Cloudflare Tunnel → `localhost:3001`)

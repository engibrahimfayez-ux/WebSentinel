# WebSentinel — SaaS Regulatory Compliance Scanner

A full-stack SaaS platform for auditing website domains against international regulatory standards (GDPR, CCPA/CPRA, HIPAA, WCAG, SOC 2, COPPA). Produces compliance scorecards, gap reports, remediation guides, and automated email reports.

## How to run

```
npm run dev
```

Runs Express + Vite dev middleware on **port 5000**. The workflow `Start application` is configured to do this automatically.

## Architecture

- **Frontend**: React 19 + Tailwind CSS 4 + Lucide icons + Motion animations (`src/`)
- **Backend**: Express server with Vite dev middleware in dev mode (`server.ts`)
- **AI**: Google Gemini via `@google/genai` for compliance audit logic
- **Persistence**: Flat file `db.json` (local fallback) or Supabase (when configured)
- **Billing**: Lemon Squeezy subscription gateway
- **Email**: Resend for transactional scan reports

## Environment variables / Secrets

All are optional — the app activates sandbox/demo mode for any missing key:

| Secret | Purpose |
|---|---|
| `GEMINI_API_KEY` | Real AI-powered compliance audits |
| `SUPABASE_URL` | Supabase project URL for auth & persistent scan history |
| `SUPABASE_KEY` | Supabase anon or service-role key |
| `LEMON_SQUEEZY_API_KEY` | Subscription billing |
| `LEMON_SQUEEZY_STORE_ID` | Lemon Squeezy store ID |
| `RESEND_API_KEY` | Email delivery for scan reports |
| `RESEND_EMAIL_SENDER` | Sender address (defaults to `onboarding@resend.dev`) |
| `SESSION_SECRET` | Express session signing |

## User preferences

- Keep existing project structure and stack — do not restructure or migrate.

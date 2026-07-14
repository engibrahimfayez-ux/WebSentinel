# WebSentinel SaaS Regulatory Compliance Scanner

WebSentinel is an advanced full-stack SaaS platform designed for auditing website domains against international regulatory standards, including GDPR, CCPA/CPRA, HIPAA, WCAG, and SOC2. It compiles compliance scorecards, identifies security gaps, provides step-by-step remediation guidebooks, and fires automated client reports.

## Key Features

-   **Multi-Standard Audits**: Choose GDPR, CCPA, HIPAA, WCAG, SOC 2, or COPPA compliance frameworks.
-   **Gemini-Powered Auditing**: Harnesses the `gemini-3.5-flash` model to perform accurate regulatory analysis.
-   **Lemon Squeezy Subscriptions**: Simulates premium checkouts and subscription limits natively.
-   **Resend Automated Emailing**: Delivers report alerts and detailed summaries directly to the client's inbox.
-   **Persistent Scan History**: Logs past logs securely for audits and compliance archives.
-   **Enterprise PDF Exports**: Instantly download or print high-fidelity audit scorecards.

---

## Configuration & Environment Setup

WebSentinel requires the following environment variables to run in production mode. Define these in your **Secrets panel in Google AI Studio** or in a local `.env` file:

```env
# Gemini API Key for model audits
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"

# Self-referential links (Cloud Run container URL)
APP_URL="https://your-websentinel-domain.com"

# Supabase Authentication & Database Integration
SUPABASE_URL="https://your-supabase-project.supabase.co"
SUPABASE_KEY="your-anon-or-service-role-key"

# Lemon Squeezy subscription gateway configuration
LEMON_SQUEEZY_API_KEY="your-lemon-squeezy-api-key"
LEMON_SQUEEZY_STORE_ID="your-lemon-squeezy-store-id"

# Resend automated transactional email configuration
RESEND_API_KEY="re_your_api_key"
RESEND_EMAIL_SENDER="onboarding@resend.dev"
```

### Sandbox Mode (No API Keys Required)

If any API keys are left blank, WebSentinel intelligently activates its built-in **Premium Sandbox Simulation**. This allows users to test the entire client flow—including sub-grades, remediation codes, Lemon Squeezy checkouts, and PDF printing—without requiring any external configuration!

---

## Technical Architecture

-   **Frontend**: React 19 + Tailwind CSS 4 + Lucide icons + Motion animations.
-   **Backend**: Express + TSX Full-Stack proxy runner on port 3000.
-   **Engine**: Google Gemini GenAI SDK (`@google/genai`).
-   **Durable fallbacks**: Flat JSON-file persistence (`db.json`) for seamless out-of-the-box local testing.

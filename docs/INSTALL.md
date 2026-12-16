# Installation and secrets | راهنمای نصب

## Requirements
- Node.js 20 or newer
- npm
- A Cloudflare account with permission to deploy Workers
- Wrangler CLI (installed through this project's package.json)

## Install dependencies
```bash
npm install
```

## Configure runtime secrets
Run each command and paste the NEW value when Wrangler prompts. Never put real values in Git files.

```bash
npx wrangler secret put TG_BOT_TOKEN
npx wrangler secret put UUID
npx wrangler secret put GEMINI_API_KEY
```

The previous exposed credentials must be revoked/rotated in their respective provider dashboards before using newly generated values.

## Local development
For local testing, copy .dev.vars.example to .dev.vars, then fill in local test values. The .dev.vars file is ignored by Git.

```bash
npm run dev
```

## Build validation
```bash
npm run check
```

This checks whether Wrangler can build the Worker. It does NOT prove that login, subscription links, QR codes, traffic counters, or Telegram integration work correctly.

## Deploy
Only after secrets and Cloudflare resources are confirmed:

```bash
npm run deploy
```

## Post-deploy functional checks
1. Open the Worker URL and verify the login screen.
2. Log in with a valid administrator account.
3. Create a test user and a test configuration.
4. Verify edit and delete operations.
5. Generate a subscription link and open it in a supported client.
6. Generate a QR code and verify that it contains the same configuration.
7. Confirm total, used, and remaining traffic and expiry values against the server-side source of truth.
8. Test Telegram integration only after rotating the bot token.

Do not use production customer accounts for initial tests. No production deployment is claimed by this document.

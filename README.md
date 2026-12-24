# WISTAB ACCOUNT BOT

Responsive account-management dashboard starter for accounts a user owns or is explicitly authorized to manage.

## Current implementation
- Dashboard, local account-record manager, integration directory, chat interface, customer and automation placeholders, security center.
- Account labels are stored locally in the browser.
- Integrations remain clearly marked Not connected until official OAuth/API credentials and secure backend flows are configured.
- No third-party passwords, OTPs, balances or transactions are collected or fabricated.

## Production requirements
1. Configure Supabase Auth and Row Level Security for user/customer isolation.
2. Implement provider-specific OAuth and encrypted server-side token storage.
3. Add provider API adapters with permission checks.
4. Add Groq behind a server-side route; never expose API keys in the browser.
5. Add n8n or a secured job runner with approval for sensitive actions.
6. Add supported financial integrations only through authorized providers.

Run locally: `npm install && npm run dev`.

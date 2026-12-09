# AI MONEY — Free Book Landing Pages

Separate landing pages:
- English: https://aimoney.unleashdg.com/eng-1
- Malayalam: https://aimoney.unleashdg.com/ml-1

## Stack
- Next.js 14 App Router, React 18, TypeScript, Tailwind CSS
- Supabase Postgres + Storage
- Resend email API
- WhatsApp Cloud API template messaging

## One-time production setup

### 1. Supabase database
In Supabase project `feztaxbrfwjeldtkmsgy`, open SQL Editor and run these migrations in order:
1. `supabase/migrations/202612080001_ai_money_book_leads.sql`
2. `supabase/migrations/202612080002_ai_money_book_storage.sql`

The first migration creates the lead table with RLS enabled and no public write/read policies. The API uses the server-side service-role key. Never expose that key in client-side code.

### 2. Upload the book
Upload the original authorized PDF as:
- Bucket: `ai-money-books`
- Object path: `ai-money-book.pdf`
- Content type: `application/pdf`

The expected public object URL is:
`https://feztaxbrfwjeldtkmsgy.supabase.co/storage/v1/object/public/ai-money-books/ai-money-book.pdf`

The bucket is public-read so the link can be opened from email and WhatsApp. The lead form is the distribution gate, not DRM; recipients can forward the PDF URL.

### 3. Vercel environment variables
Add the values in `.env.example` to the Vercel Production environment. Required for lead capture and delivery:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only secret)
- `AI_MONEY_BOOK_URL`
- `RESEND_API_KEY`
- `AI_MONEY_FROM_EMAIL`
- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`
- `WHATSAPP_TEMPLATE_NAME`
- `WHATSAPP_TEMPLATE_LANGUAGE_EN`
- `WHATSAPP_TEMPLATE_LANGUAGE_ML`

Verify `aimoney.unleashdg.com` as a sending domain in Resend and publish the required DNS records before using `book@aimoney.unleashdg.com`.

Create an approved WhatsApp utility template named `ai_money_book_delivery` with one body variable containing the book URL. Ensure both `en_US` and `ml` translations are approved. If Meta uses a different Malayalam locale code for the approved template, set `WHATSAPP_TEMPLATE_LANGUAGE_ML` accordingly.

### 4. Deploy
The repository is connected to the deployment workflow only if the Vercel Git integration is configured. Pushes to `main` should trigger a deployment. Confirm the Production deployment is Ready and the domain is assigned to this project.

### 5. Smoke tests
- Visit both routes on mobile and desktop.
- Submit an English test lead and a Malayalam test lead with explicit email/WhatsApp delivery consent.
- Confirm each lead appears in `ai_money_book_leads` with correct language, consent, and UTM fields.
- Confirm Resend accepts each email and WhatsApp Cloud API returns a successful message response.
- Confirm the PDF URL opens and downloads the actual book.
- Test missing/invalid phone, missing consent, and an empty honeypot.
- Do not claim a delivery succeeded merely because the lead row was saved.

## Local checks
```bash
npm ci
npm run build
```

No book/course upsell is included in this funnel. The optional marketing checkbox is separate from the required book-delivery consent.

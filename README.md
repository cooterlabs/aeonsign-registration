Registration site for the Aeon Scheduler Live Demo webinar, built with Next.js, HeroUI, react-hook-form + zod, Prisma + Neon Postgres, and Zoho ZeptoMail SMTP.

## Setup

1. Copy the environment file and fill in real values:

   ```bash
   cp .env.example .env
   ```

2. Generate an admin password hash and put it in `ADMIN_PASSWORD_HASH`:

   ```bash
   node scripts/hash-password.mjs "your-password"
   ```

3. Generate a `JWT_SECRET`:

   ```bash
   openssl rand -base64 32
   ```

4. Point `DATABASE_URL` (pooled) and `DIRECT_URL` (unpooled) at your Neon project, then push
   the schema:

   ```bash
   npx prisma db push
   ```

5. Fill in the ZeptoMail SMTP credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`) —
   see the comments in `.env.example`.

6. Run the dev server:

   ```bash
   npm run dev
   ```

## Routes

- `/` — registration form
- `/thank-you` — confirmation page shown after registering
- `/admin/login` — admin sign-in
- `/admin` — table of registrations (requires sign-in)

## Project structure

- `app/` — pages and API routes
- `components/` — client-side form components
- `lib/` — database, mail, auth, validation, and event constants
- `prisma/schema.prisma` — database schema (`npx prisma db push` to apply changes)
- `scripts/` — one-off setup scripts

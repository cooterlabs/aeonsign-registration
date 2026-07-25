Registration site for the Aeon Sign Live Demo webinar, built with Next.js, HeroUI, react-hook-form + zod, Postgres, and Outlook SMTP.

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

4. Point `DATABASE_URL` at a Postgres instance. The `registrations` table is created
   automatically on first use — no migration step needed.

5. Fill in the Outlook SMTP credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`).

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
- `scripts/` — one-off setup scripts

# MaheshLabs

Podcast website, blog, newsletter signup, and password-protected Studio.

```sh
npm install
npm run db:migrate
npm run db:seed
npm run admin:password
npm run dev
```

Open http://localhost:4173. Studio: `/admin/`.

Neon provides `DATABASE_URL` and `DATABASE_URL_UNPOOLED` in `.env.local`. The password command stores a hash there. Configure the same values on your hosting provider.

```sh
npm run check
npm run build
npm start
```

Requires Node.js 20.9+ and a Next.js server host. See [newsletter setup](NEWSLETTER.md) for email delivery, subscriber early access, and scheduling.

## Academy sign-in

Google, Discord and email link sign-in use [Better Auth](https://www.better-auth.com). Email links use the newsletter's sender and settings. Signing in is optional: every Academy page is public. Visitors don't see the sign-in button until every step is done.

1. Run `npm run db:migrate` to add the `academy_*` tables.
2. Set `BETTER_AUTH_URL` to the site's origin and `BETTER_AUTH_SECRET` to the output of `openssl rand -base64 32`.
3. Create a Google OAuth client (web application) and a Discord application. Add these redirect URLs for each origin you use:
   - `http://localhost:4173/api/auth/callback/google` and `http://localhost:4173/api/auth/callback/discord`
   - `https://maheshlabs.io/api/auth/callback/google` and `https://maheshlabs.io/api/auth/callback/discord`
4. Add the client IDs and secrets listed in `.env.example`, then rebuild and restart the site. One provider is enough. Email links work without either, once newsletter sending is set up.

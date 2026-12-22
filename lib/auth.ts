import "server-only";
import { createHash } from "node:crypto";
import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { magicLink } from "better-auth/plugins";
import { Pool } from "pg";
import { HttpError, rateLimit } from "./admin-auth";
import { authOptions } from "./auth-options";
import { emailConfiguration, sendNewsletterEmail } from "./newsletter-email";
import { newsletterTemplate } from "./newsletter-template";

const env = process.env;

export const signInProviders = {
  google: Boolean(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET),
  discord: Boolean(env.DISCORD_CLIENT_ID && env.DISCORD_CLIENT_SECRET),
  // Uses the newsletter's sender, so it works wherever newsletters do.
  email: emailConfiguration().ready,
};

export const signInReady = Boolean(
  env.DATABASE_URL &&
    env.BETTER_AUTH_SECRET &&
    env.BETTER_AUTH_URL &&
    Object.values(signInProviders).some(Boolean),
);

/** Visitors only see sign-in once it works. Developers see it before that. */
export const showSignIn = signInReady || env.NODE_ENV !== "production";

async function sendSignInLink(email: string, url: string, request?: Request) {
  try {
    if (request) await rateLimit(request, "academy-link-ip", 30, 600);
    await rateLimit(
      request ?? new Request(url),
      "academy-link-email",
      3,
      900,
      email.toLowerCase(),
    );
  } catch (error) {
    if (error instanceof HttpError)
      throw new APIError("TOO_MANY_REQUESTS", { message: error.message });
    throw error;
  }
  const message = newsletterTemplate(
    {
      id: "",
      updatedAt: "",
      title: "Academy sign-in",
      subject: "Sign in to MaheshLabs Academy",
      preheader: "Your sign-in link is inside.",
      body: "Use the button below to sign in. The link works once, for the next 10 minutes.",
      earlyAccessUrl: "",
      earlyAccessEpisode: null,
      status: "draft",
    },
    {
      watchUrl: url,
      notice: {
        label: "MaheshLabs Academy",
        action: "Sign in",
        footer:
          "You got this email because someone asked to sign in with this address. If it wasn't you, ignore it.",
      },
    },
  );
  const key = createHash("sha256").update(url).digest("hex");
  await sendNewsletterEmail({ to: email, ...message, key: `sign-in/${key}` });
}

function createAuth() {
  return betterAuth({
    ...authOptions,
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    onAPIError: { errorURL: "/academy/sign-in/" },
    database: new Pool({ connectionString: env.DATABASE_URL, max: 5 }),
    plugins: signInProviders.email
      ? [
          magicLink({
            expiresIn: 600,
            storeToken: "hashed",
            // Classmates often share one address on campus Wi-Fi.
            rateLimit: { window: 60, max: 20 },
            sendMagicLink: ({ email, url }, context) =>
              sendSignInLink(email, url, context?.request),
          }),
        ]
      : [],
    socialProviders: {
      ...(signInProviders.google && {
        google: {
          clientId: env.GOOGLE_CLIENT_ID!,
          clientSecret: env.GOOGLE_CLIENT_SECRET!,
        },
      }),
      ...(signInProviders.discord && {
        discord: {
          clientId: env.DISCORD_CLIENT_ID!,
          clientSecret: env.DISCORD_CLIENT_SECRET!,
        },
      }),
    },
  });
}

// Created on first use, so builds work without the sign-in keys.
const store = globalThis as unknown as {
  academyAuth?: ReturnType<typeof createAuth>;
};
export const auth = () => (store.academyAuth ??= createAuth());

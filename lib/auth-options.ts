/** Shared by the app and the migration in db/migrations/004_academy_auth.sql. */
export const authOptions = {
  appName: "MaheshLabs Academy",
  user: { modelName: "academy_users" },
  session: { modelName: "academy_sessions" },
  account: {
    modelName: "academy_accounts",
    // Fills in the name and photo when an email account adds Google or Discord.
    accountLinking: { updateUserInfoOnLink: true },
  },
  verification: { modelName: "academy_verifications" },
  advanced: {
    cookiePrefix: "maheshlabs-academy",
    // next.config.ts adds a trailing slash to every URL.
    skipTrailingSlashes: true,
  },
};

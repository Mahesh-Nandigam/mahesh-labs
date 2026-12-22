import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { AcademySignIn } from "@/components/academy-sign-in";
import { AcademyIcon } from "@/components/navigation-icons";
import { auth, showSignIn, signInProviders, signInReady } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false },
};

export const dynamic = "force-dynamic";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  if (!showSignIn) notFound();
  const { next, error } = await searchParams;
  // Only ever return to a page inside the Academy.
  const returnTo =
    typeof next === "string" && /^\/academy\/(?!sign-in)[\w/-]*$/.test(next)
      ? next
      : "/academy/";
  if (
    signInReady &&
    (await auth().api.getSession({ headers: await headers() }))
  )
    redirect(returnTo);
  return (
    <main id="main" className="wrap hue-amber">
      <div className="sign-in">
        <AcademyIcon />
        <h1>Sign in to the Academy</h1>
        <p>
          Use an account you already have, or your email. No password needed.
        </p>
        <AcademySignIn
          providers={
            signInReady
              ? signInProviders
              : { google: false, discord: false, email: false }
          }
          next={returnTo}
          error={error}
        />
        {!signInReady && (
          <p className="sign-in-note">
            Not set up yet. Add the sign-in keys listed in README.md. Only
            developers see this page until then.
          </p>
        )}
        <Link className="text-link" href={returnTo}>
          Continue without signing in
        </Link>
      </div>
    </main>
  );
}

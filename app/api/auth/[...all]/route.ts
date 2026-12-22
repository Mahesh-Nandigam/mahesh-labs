import { auth, signInReady } from "@/lib/auth";

export const dynamic = "force-dynamic";

const handle = (request: Request) =>
  signInReady
    ? auth().handler(request)
    : Response.json({ error: "Sign-in is not set up." }, { status: 503 });

export { handle as GET, handle as POST };

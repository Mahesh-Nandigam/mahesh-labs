import "server-only";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { z } from "zod";
import { hasAdminSession } from "./admin-auth";
import type { BlogPost } from "./blog";
import { db } from "./db";
export const adminDb = cache(async () => {
  if (!(await hasAdminSession())) redirect("/admin/sign-in/");
  return db();
});
export async function getStudioBlogPost(id: string) {
  const pool = await adminDb();
  if (!z.uuid().safeParse(id).success) notFound();
  const result = await pool.query(
    `SELECT content, published, published_at, updated_at::text AS revision
      FROM studio_posts WHERE id = $1`,
    [id],
  );
  if (!result.rowCount) notFound();
  return result.rows[0] as {
    content: BlogPost;
    published: boolean;
    published_at: string | Date | null;
    revision: string;
  };
}
export function pageNumber(
  value: string | undefined,
  total: number,
  size = 50,
) {
  const n = Number(value);
  return Math.min(
    Math.max(1, Math.ceil(total / size)),
    Number.isSafeInteger(n) && n > 0 ? n : 1,
  );
}
export const dateLabel = (date: Date | string) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(date));

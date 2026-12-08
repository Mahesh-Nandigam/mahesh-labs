import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPost } from "@/lib/blog-store";
import { BlogArticle } from "@/components/blog-article";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = await getBlogPost((await params).slug);
  return post
    ? {
        title: post.title,
        description: post.excerpt,
        openGraph: {
          type: "article",
          title: post.title,
          description: post.excerpt,
          publishedTime: new Date(post.publishedAt).toISOString(),
          authors: [post.author],
          ...(post.cover ? { images: [post.cover] } : {}),
        },
        alternates: { canonical: `/blog/${post.slug}/` },
      }
    : { title: "Post not found" };
}
export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getBlogPost((await params).slug);
  if (!post) notFound();
  return <BlogArticle post={post} />;
}

import { BlogArticle } from "@/components/blog-article";
import { readingMinutes } from "@/lib/blog";
import { getStudioBlogPost } from "@/lib/studio-store";

export const dynamic = "force-dynamic";
export const metadata = { title: "Article preview" };

export default async function BlogPreview({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { content, published, published_at } = await getStudioBlogPost(id);
  return (
    <BlogArticle
      editorHref={`/admin/blog/${id}/`}
      post={{
        ...content,
        readingMinutes: readingMinutes(content.body),
        publishedAt:
          published && published_at
            ? new Date(published_at).toISOString()
            : undefined,
      }}
    />
  );
}

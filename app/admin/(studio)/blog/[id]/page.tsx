import { getStudioBlogPost } from "@/lib/studio-store";
import { BlogEditor } from "@/components/admin/blog-editor";
export default async function EditPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getStudioBlogPost(id);
  return (
    <BlogEditor
      id={id}
      initial={post.content}
      published={post.published}
      revision={post.revision}
    />
  );
}

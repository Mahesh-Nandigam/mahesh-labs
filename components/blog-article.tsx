import Link from "next/link";
import { tableOfContents, type BlogPost } from "@/lib/blog";
import { creators } from "@/lib/creators";
import { BlogMarkdown } from "@/components/blog-markdown";

export function BlogArticle({
  post,
  editorHref,
}: {
  post: BlogPost & { publishedAt?: string; readingMinutes: number };
  editorHref?: string;
}) {
  const contents = tableOfContents(post.body);
  const author = creators.find((creator) => creator.name === post.author);
  const date = post.publishedAt ? new Date(post.publishedAt) : null;
  return (
    <main id="main" className="blog-article wrap">
      <Link className="text-link" href={editorHref || "/blog/"}>
        {editorHref ? "Back to editor" : "The MaheshLabs blog"}
      </Link>
      <header className="blog-article-heading">
        <div className="blog-tags">
          {post.tags.map((tag) => (
            <Link href={`/blog/?${new URLSearchParams({ tag })}`} key={tag}>
              {tag}
            </Link>
          ))}
        </div>
        <h1>{post.title}</h1>
        {post.excerpt && <p>{post.excerpt}</p>}
        <div className="blog-author">
          <span className="blog-author-avatar" aria-hidden="true">
            {author ? (
              <img
                className={author.portraitClass}
                src={author.image}
                alt=""
                width={44}
                height={44}
              />
            ) : (
              post.author.charAt(0)
            )}
          </span>
          <span>
            <strong>{post.author}</strong>
            <span>
              {date ? (
                <time dateTime={date.toISOString()}>
                  {new Intl.DateTimeFormat("en-IN", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(date)}
                </time>
              ) : (
                "Draft preview"
              )}{" "}
              · {post.readingMinutes} min read
            </span>
          </span>
        </div>
      </header>
      {post.cover && (
        <img
          className="blog-article-cover"
          src={post.cover}
          alt=""
          width="1280"
          height="720"
        />
      )}
      <div className={`blog-article-layout${contents.length ? "" : " no-toc"}`}>
        <article>
          <BlogMarkdown body={post.body} />
          <div className="blog-endnote">
            Good questions. Real journeys.
            <br />
            <Link href="/#newsletter">Join the MaheshLabs newsletter</Link>
          </div>
        </article>
        {contents.length > 0 && (
          <aside className="blog-toc">
            <p>IN THIS ARTICLE</p>
            <nav aria-label="Table of contents">
              {contents.map((item) => (
                <a
                  key={item.id}
                  className={item.level === 3 ? "nested" : ""}
                  href={`#${item.id}`}
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </aside>
        )}
      </div>
    </main>
  );
}

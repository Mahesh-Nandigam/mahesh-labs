import {
  Hero,
  TopicRibbon,
  OurStory,
  OurTeam,
  Connect,
} from "@/components/home-sections";
import { GsocBanner } from "@/components/gsoc-banner";
import { EpisodeArchive } from "@/components/episode-archive";
import { LegacyEpisodeLinks } from "@/components/legacy-episode-links";
import { getPublicEpisodes } from "@/lib/content-store";
import { showGsocGuideLinks } from "@/lib/site";
import { NewsletterSignup } from "@/components/newsletter-signup";
import content from "@/content/homepage.json";

import { getBlogPosts } from "@/lib/blog-store";
import { BlogIcon } from "@/components/navigation-icons";
import { BlogCards } from "@/components/blog-cards";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [episodes, posts] = await Promise.all([
    getPublicEpisodes(),
    getBlogPosts(),
  ]);
  return (
    <main id="main">
      <Hero episodes={episodes} content={content} />
      <TopicRibbon />
      {showGsocGuideLinks && <GsocBanner />}
      <EpisodeArchive episodes={episodes} preview />
      <OurStory content={content} />
      <OurTeam content={content} />
      {posts.length > 0 && (
        <section className="wrap section-space home-blog hue-red">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <BlogIcon />
                From the notebook
              </p>
              <h2>
                Beyond the <em>conversation.</em>
              </h2>
            </div>
            <Link className="text-link" href="/blog/">
              Read the blog
            </Link>
          </div>
          <BlogCards posts={posts.slice(0, 3)} />
        </section>
      )}
      <NewsletterSignup
        title={content.newsletterTitle}
        description={content.newsletterDescription}
      />
      <Connect />
      <LegacyEpisodeLinks numbers={episodes.map((episode) => episode.number)} />
    </main>
  );
}

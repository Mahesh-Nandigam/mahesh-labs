import Image from "next/image";
import Link from "next/link";
import { creators } from "@/lib/creators";
import { type Episode, episodePath } from "@/lib/episodes";
import { FeaturedEpisodes } from "./featured-episodes";
import {
  ChatIcon,
  ConversationsIcon,
  IdeaIcon,
  PeopleIcon,
} from "./navigation-icons";
import { ProfileLinks } from "./profile-links";
import { SocialIcon } from "./social-icon";
import type homepageContent from "@/content/homepage.json";

type HomepageContent = typeof homepageContent;

export function Hero({
  episodes,
  content,
}: {
  episodes: Episode[];
  content: HomepageContent;
}) {
  const releasedEpisodes = episodes
    .filter((episode) => episode.videoId)
    .sort((a, b) => b.number - a.number);
  const latestEpisode = releasedEpisodes[0];
  return (
    <section className="hero wrap hue-blue" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <ConversationsIcon />
          New episodes every Saturday
        </p>
        <h1 id="hero-title" className="hero-mission-title">
          <span className="cms-lines">{content.heroTitle}</span>
          <br />
          <em>{content.heroEmphasis}</em>
        </h1>
        <p className="hero-description">{content.heroDescription}</p>
        <div className="hero-actions">
          {latestEpisode && (
            <Link
              className="button button-blue"
              href={episodePath(latestEpisode.number)}
            >
              <span className="play-icon" aria-hidden="true"></span> Watch
              latest podcast
            </Link>
          )}
          <a className="button button-outline" href="#episodes">
            Explore the conversations
          </a>
        </div>
        <div
          className="hero-creators"
          aria-label="The people behind MaheshLabs"
        >
          {creators.map((creator) => (
            <a className="hero-creator" href="#team" key={creator.name}>
              <Image
                className={creator.portraitClass}
                src={creator.image}
                width={48}
                height={48}
                alt=""
                priority
              />
              <span>
                <strong>
                  <span>{creator.name.split(" ")[0]}</span>{" "}
                  <span>{creator.name.split(" ").slice(1).join(" ")}</span>
                </strong>
                <span>{creator.role}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
      {releasedEpisodes.length ? (
        <FeaturedEpisodes
          episodes={releasedEpisodes.map(
            ({
              number,
              videoId,
              guest,
              title,
              image,
              duration,
              topics,
              role,
            }) => ({
              number,
              videoId,
              guest,
              title,
              image,
              duration,
              topics,
              role,
            }),
          )}
        />
      ) : (
        <div className="hero-no-episodes">
          <p className="eyebrow">Something good is on the way</p>
          <h2>
            A new conversation
            <br />
            <em>starts here.</em>
          </h2>
          <Link className="button button-blue" href="/#newsletter">
            Get the next update
          </Link>
        </div>
      )}
    </section>
  );
}

export function TopicRibbon() {
  return (
    <div className="topic-ribbon" aria-label="Topics we talk about">
      <div className="wrap ribbon-inner">
        <span>Careers &amp; growth</span>
        <i aria-hidden="true" />
        <span>Business &amp; ideas</span>
        <i aria-hidden="true" />
        <span>Creativity</span>
        <i aria-hidden="true" />
        <span>Life &amp; culture</span>
        <i aria-hidden="true" />
        <span>Human stories</span>
      </div>
    </div>
  );
}

export function OurStory({ content }: { content: HomepageContent }) {
  return (
    <section
      id="about"
      className="about-section panel wrap hue-amber"
      aria-labelledby="about-title"
    >
      <div className="about-layout">
        <div className="story-identity">
          <IdeaIcon />
          <p className="small-note">
            A bit of curiosity
            <br />
            can take you a long way.
          </p>
        </div>
        <div>
          <p className="eyebrow">Why we’re here</p>
          <h2 id="about-title">
            <span className="cms-lines">{content.storyTitle}</span>{" "}
            <em>{content.storyEmphasis}</em>
          </h2>
          <div className="about-prose">
            <p>{content.storyFirst}</p>
            <p>{content.storySecond}</p>
          </div>
          <p className="about-signoff">{content.storySignoff}</p>
        </div>
      </div>
    </section>
  );
}

export function OurTeam({ content }: { content: HomepageContent }) {
  return (
    <section
      id="team"
      className="team-section wrap section-space hue-amber"
      aria-labelledby="team-title"
    >
      <div className="section-heading">
        <div>
        <p className="eyebrow">
          <PeopleIcon />
          Meet the creators
        </p>
        <h2 id="team-title">
          Two friends. One shared <em>curiosity.</em>
        </h2>
        </div>
        <p>{content.teamIntro}</p>
      </div>
      <div className="team-grid">
        {creators.map((creator) => (
          <article className="team-card" key={creator.name}>
            <div className="team-identity">
              <Image
                className={creator.portraitClass}
                src={creator.image}
                width={90}
                height={90}
                alt={creator.name}
              />
              <div>
                {creator.eyebrow !== creator.role && (
                  <p className="eyebrow">{creator.eyebrow}</p>
                )}
                <h3>{creator.name}</h3>
                <p>{creator.role}</p>
              </div>
            </div>
            <p>{creator.description}</p>
            <ProfileLinks links={creator.links} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function Connect() {
  return (
    <section id="connect" className="connect-section panel wrap hue-purple">
      <div className="connect-layout">
        <div>
          <p className="eyebrow">
            <ChatIcon />
            Let’s keep the conversation going
          </p>
          <h2>
            Stay curious.
            <br />
            <em>See you Saturday.</em>
          </h2>
          <p>
            New episodes every Saturday on Mahesh Nandigam’s channel.{" "}
            <br />
            Subscribe and come along for the next conversation.
          </p>
          <a
            className="button button-blue"
            href="https://www.youtube.com/@MAHESHNANDIGAM-t9z?sub_confirmation=1"
            target="_blank"
            rel="noopener"
          >
            <SocialIcon platform="youtube" />
            Subscribe on YouTube
          </a>
        </div>
        <aside className="conversation-invite">
          <h3>Who should we invite next?</h3>
          <p>
            Want to join us as a guest? Tell us what you’d like to talk about.
            Have someone else in mind? Send us their name.
          </p>
          <a
            className="text-link"
            href="https://x.com/mahesh_labs"
            target="_blank"
            rel="noopener"
          >
            Get in touch on X{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
    </section>
  );
}

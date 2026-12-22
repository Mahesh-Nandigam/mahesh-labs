import Image from "next/image";
import Link from "next/link";
import { episodePath, type Episode } from "@/lib/episodes";
import { PlayIcon } from "./icons";

/** One link, on the title, stretched over the whole tile. */
export function EpisodeCard({ episode }: { episode: Episode }) {
  const released = Boolean(episode.videoId);
  const action = released
    ? "Watch"
    : episode.teaser
      ? "Teaser"
      : "Preview";
  return (
    <article className="episode-card">
      <div
        className={`episode-art${released ? "" : " episode-art-unreleased"}`}
      >
        <Image
          src={episode.image}
          alt={`${episode.guest} and Mahesh Nandigam`}
          width={1280}
          height={720}
          sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
        />
        {released ? (
          <>
            <span className="small-play">
              <PlayIcon />
            </span>
            <span className="duration">{episode.duration}</span>
          </>
        ) : (
          <span className="episode-preview-details">
            <span className="episode-coming-soon">Coming soon</span>
            {episode.teaser && (
              <span className="episode-teaser-cue">
                <span className="episode-teaser-play">
                  <PlayIcon />
                </span>
                <span>
                  {episode.teaserDuration
                    ? `${episode.teaserDuration}s teaser`
                    : "Watch teaser"}
                </span>
              </span>
            )}
          </span>
        )}
      </div>
      <div className="episode-copy">
        <div className="episode-meta">
          <span className="episode-number">
            Ep. {String(episode.number).padStart(2, "0")}
          </span>
          <span className="episode-guest">{episode.guest}</span>
        </div>
        <h3>
          <Link
            className="episode-title"
            href={episodePath(episode.number)}
          >
            {episode.title}
          </Link>
        </h3>
        <p className="episode-role">{episode.role}</p>
      </div>
      <div className="episode-card-foot">
        <span className="topic-label">
          {episode.topics.slice(0, 2).join(" · ")}
        </span>
        <span className="episode-action" aria-hidden="true">
          {(released || episode.teaser) && <PlayIcon />}
          {action}
        </span>
      </div>
    </article>
  );
}

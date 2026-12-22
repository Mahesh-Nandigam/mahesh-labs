"use client";

import { useState } from "react";
import Link from "next/link";
import { sortEpisodes, type Episode } from "@/lib/episodes";
import { EpisodeCard } from "./episode-card";
import { ArrowIcon, SearchIcon } from "./icons";
import { ConversationsIcon } from "./navigation-icons";

export interface TopicFilter {
  topic: string;
  count: number;
}

export function EpisodeArchive({
  episodes,
  preview = false,
  initialQuery = "",
  initialTopic = "All",
  page = 1,
  total = 0,
  filters = [],
}: {
  episodes: Episode[];
  preview?: boolean;
  initialQuery?: string;
  initialTopic?: string;
  page?: number;
  total?: number;
  filters?: TopicFilter[];
}) {
  const [query, setQuery] = useState(initialQuery);
  const Heading = preview ? "h2" : "h1";
  const visible = preview ? sortEpisodes(episodes).slice(0, 6) : episodes;
  const pageUrl = (n: number) =>
    `/episodes/?${new URLSearchParams({ page: String(n), q: initialQuery, topic: initialTopic })}`;

  return (
    <section
      id="episodes"
      className={`episodes-section wrap section-space hue-blue${preview ? "" : " page-section"}`}
      aria-labelledby="episodes-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <ConversationsIcon />
            Pull up a chair
          </p>
          <Heading id="episodes-title">
            Find your next <em>rabbit hole.</em>
          </Heading>
        </div>
        {!preview && (
          <form className="field episode-search" action="/episodes/" method="get">
            <SearchIcon />
            <input
              aria-label="Search episodes"
              name="q"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Find a conversation…"
              autoComplete="off"
            />
            <input type="hidden" name="topic" value={initialTopic} />
            <button
              className="button field-send"
              type="submit"
              aria-label="Search"
              title="Search"
            >
              <ArrowIcon />
            </button>
          </form>
        )}
      </div>
      {!preview && (
        <nav className="filters" aria-label="Filter conversations by topic">
          {filters.map(({ topic, count }) => (
            <Link
              key={topic}
              href={`/episodes/?${new URLSearchParams({ q: query, topic })}`}
              className={`filter${initialTopic === topic ? " active" : ""}`}
              aria-current={initialTopic === topic ? "page" : undefined}
            >
              {topic === "All" ? "All conversations" : topic}
              <span className="filter-count">{count}</span>
            </Link>
          ))}
        </nav>
      )}
      <div
        className={`episode-grid${preview ? " homepage-episodes" : ""}`}
        aria-live="polite"
      >
        {visible.map((episode) => (
          <EpisodeCard key={episode.number} episode={episode} />
        ))}
      </div>
      {visible.length === 0 && (
        <p className="empty-state" role="status">
          No conversations found.{" "}
          <Link className="inline-button" href="/episodes/">
            Show all conversations
          </Link>
        </p>
      )}
      {preview ? (
        <div className="archive-more">
          <Link className="button button-outline" href="/episodes/">
            More conversations
          </Link>
        </div>
      ) : (
        <nav className="archive-pagination" aria-label="Episode pages">
          <span>
            {total} conversations · Page {page} of{" "}
            {Math.max(1, Math.ceil(total / 12))}
          </span>
          <div>
            {page > 1 && (
              <Link className="button button-outline" href={pageUrl(page - 1)}>
                Previous
              </Link>
            )}
            {page * 12 < total && (
              <Link className="button button-outline" href={pageUrl(page + 1)}>
                Next
              </Link>
            )}
          </div>
        </nav>
      )}
    </section>
  );
}

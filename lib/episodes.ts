export interface Chapter {
  time: string;
  seconds: number;
  title: string;
}

export interface Episode {
  number: number;
  guest: string | null;
  title: string;
  description: string;
  topics: string[];
  role: string;
  image: string;
  videoId: string | null;
  duration: string;
  status: string;
  publicReleaseAt?: string;
  externalPlayback?: boolean;
  teaser?: string;
  teaserDuration?: number;
  chapters: Chapter[];
  links: { name: string; url: string }[];
}

export const channelUrl = "https://www.youtube.com/@MAHESHNANDIGAM-t9z";
export const subscribeUrl = `${channelUrl}?sub_confirmation=1`;
export const episodePath = (number: number) => `/episodes/${number}/`;
export const videoUrl = (episode: Episode, seconds = 0) => {
  if (!episode.videoId) return null;
  return `https://www.youtube.com/watch?v=${episode.videoId}${seconds ? `&t=${seconds}s` : ""}`;
};
export const sortEpisodes = (episodes: Episode[]) =>
  [...episodes].sort(
    (a, b) =>
      Number(Boolean(a.videoId)) - Number(Boolean(b.videoId)) ||
      b.number - a.number,
  );

/** Released episodes that share the most topics, newest first among equals. */
export const relatedEpisodes = (current: Episode, episodes: Episode[]) => {
  const shared = (episode: Episode) =>
    episode.topics.filter((topic) => current.topics.includes(topic)).length;
  return episodes
    .filter((episode) => episode.videoId && episode.number !== current.number)
    .sort((a, b) => shared(b) - shared(a) || b.number - a.number)
    .slice(0, 3);
};

import type { Repository } from "@/lib/api";

import type { ChipTone } from "./status-chip";

/**
 * State derivation and copy for the repo overview, from the design export
 * (docs/design/githMind UI Design.html → "githMind Repo Overview").
 *
 * The design enumerates seven states. Six of them come from the repository's
 * four `indexStatus` values, split two ways:
 *
 *  - INDEXING splits into "listing" and "indexing". The backend walks the
 *    GitHub tree before it knows a file count, so `filesTotal === 0` while
 *    INDEXING means the total is still unknown — exactly what the design's
 *    "Listing files" panel describes ("a percentage appears once the file
 *    count is known").
 *  - READY splits into "ready" and "warning". A READY repo with an
 *    `errorMessage` is a partial success, not a failure — the backend keeps
 *    FAILED for genuine failures — so chat is available either way.
 *
 * The seventh, "notFound", comes from the API 404ing.
 */
export type OverviewState =
  | "pending"
  | "listing"
  | "indexing"
  | "ready"
  | "warning"
  | "failed";

export function overviewStateOf(repo: Repository): OverviewState {
  switch (repo.indexStatus) {
    case "PENDING":
      return "pending";
    case "INDEXING":
      return repo.filesTotal > 0 ? "indexing" : "listing";
    case "READY":
      return repo.errorMessage ? "warning" : "ready";
    case "FAILED":
      return "failed";
  }
}

/** Status chip shown beside the repository name. */
export const STATE_CHIP: Record<OverviewState, { label: string; tone: ChipTone }> = {
  pending: { label: "PENDING", tone: "pe" },
  listing: { label: "INDEXING", tone: "vi" },
  indexing: { label: "INDEXING", tone: "vi" },
  ready: { label: "READY", tone: "ok" },
  warning: { label: "READY", tone: "ok" },
  failed: { label: "FAILED", tone: "err" },
};

/**
 * The index button's label, and whether it is the filled (primary) button.
 * `null` means the design hides the button entirely — there is nothing useful
 * to press while a run is already walking the tree or embedding files.
 */
export const STATE_INDEX_ACTION: Record<
  OverviewState,
  { label: string; primary: boolean } | null
> = {
  pending: { label: "Index this repo", primary: true },
  listing: null,
  indexing: null,
  ready: { label: "Re-index", primary: false },
  warning: { label: "Re-index", primary: false },
  failed: { label: "Retry indexing", primary: true },
};

/** Chat is reachable once there is something indexed to search. */
export function canChat(state: OverviewState) {
  return state === "ready" || state === "warning";
}

export const OVERVIEW_COPY = {
  back: "← All repositories",
  openChat: "Open chat",
  openOnGithub: "Open on GitHub ↗",
  privateLabel: "Private",
  stats: {
    files: "Files processed",
    chunks: "Chunks indexed",
    indexed: "Last indexed",
  },
  pending: {
    title: "This repository is not indexed yet",
    body: "Indexing reads every file and prepares it for search. Chat unlocks when it finishes.",
  },
  listing: {
    title: "Listing files",
    body: "Walking the repository tree. A percentage appears once the file count is known.",
  },
  indexing: {
    title: "Indexing in progress",
  },
  ready: {
    title: "Ready to chat",
    body: "Ask how things work, where something lives, or what a function does. Answers cite the files they came from.",
  },
  warning: {
    title: "Indexed with a warning. Chat is available.",
  },
  failed: {
    title: "Indexing failed",
  },
  notFound: {
    code: "404",
    title: "Repository not found",
    body: "It may have been removed, or it is not part of your account.",
    action: "Back to repositories",
  },
} as const;

/** "240 of 480 files, 1,126 chunks. ..." under the progress bar. */
export function indexingDetail(repo: Repository) {
  return `${repo.filesProcessed.toLocaleString()} of ${repo.filesTotal.toLocaleString()} files, ${repo.chunkCount.toLocaleString()} chunks. The count updates every few files, so the bar moves in steps.`;
}

export function percentOf(repo: Repository) {
  if (!repo.filesTotal) return 0;
  return Math.min(100, Math.round((repo.filesProcessed / repo.filesTotal) * 100));
}

/** The design shows "240 / 480", or a bare "0" before any run. */
export function filesStat(repo: Repository) {
  return repo.filesTotal
    ? `${repo.filesProcessed.toLocaleString()} / ${repo.filesTotal.toLocaleString()}`
    : "0";
}

/** The design's sample reads "Today"; anything older falls back to a date. */
export function lastIndexedStat(indexedAt: string | null) {
  if (!indexedAt) return "Never";

  const then = new Date(indexedAt);
  if (Number.isNaN(then.getTime())) return "Never";

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const dayMs = 24 * 60 * 60 * 1000;

  if (then >= startOfToday) return "Today";
  if (then >= new Date(startOfToday.getTime() - dayMs)) return "Yesterday";

  return then.toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

/** Language dot colours match the repositories list. */
export { languageDotClass } from "./repo-list-content";

/** Stand-in repository, shaped like the API's `Repository`. */
export const PLACEHOLDER_REPO: Repository = {
  id: "2",
  githubRepoId: 2,
  owner: "acme",
  name: "web-app",
  fullName: "acme/web-app",
  isPrivate: true,
  defaultBranch: "main",
  language: "TypeScript",
  htmlUrl: "https://github.com/acme/web-app",
  description: "Customer dashboard built with Next.js.",
  indexStatus: "INDEXING",
  indexedAt: null,
  chunkCount: 1126,
  filesTotal: 480,
  filesProcessed: 240,
  errorMessage: null,
};

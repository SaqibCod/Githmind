"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { AlertTriangleIcon } from "@/components/icons/alert-triangle-icon";
import { useRepository, useStartIndexing } from "@/hooks/use-repos";
import { ApiError } from "@/lib/api";
import { cn } from "@/lib/utils";

import { RepoIndexPanel } from "./repo-index-panel";
import {
  OVERVIEW_COPY,
  STATE_CHIP,
  STATE_INDEX_ACTION,
  canChat,
  filesStat,
  languageDotClass,
  lastIndexedStat,
  overviewStateOf,
} from "./repo-overview-content";
import { StatusChip } from "./status-chip";

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-gm-2xl border border-gm-line bg-gm-card p-5.5">
      <span className="text-gm-sm text-gm-faint">{label}</span>
      <span className="text-gm-d-sm font-medium tracking-gm-tight text-gm-strong sm:text-gm-d-lg">
        {value}
      </span>
    </div>
  );
}

function NotFound() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-gm-3xl border border-dashed border-gm-line2 px-6 py-22 text-center">
      <div className="font-gm-mono text-gm-sm text-gm-accent-t">
        {OVERVIEW_COPY.notFound.code}
      </div>
      <h1 className="text-gm-d-lg font-medium tracking-gm-tight text-gm-strong">
        {OVERVIEW_COPY.notFound.title}
      </h1>
      <p className="max-w-105 text-gm-md leading-gm-loose text-gm-muted">
        {OVERVIEW_COPY.notFound.body}
      </p>
      <Link
        href="/dashboard"
        className="flex h-11.5 items-center justify-center rounded-full bg-gm-cta-bg px-6 text-gm-base font-semibold text-gm-cta-fg"
      >
        {OVERVIEW_COPY.notFound.action}
      </Link>
    </div>
  );
}

/**
 * Per-repository indexing overview. The repository comes from `?repo=`, which
 * is what the repositories list links to for every non-READY row.
 */
export function RepoOverviewView() {
  const repoId = useSearchParams().get("repo") ?? "";
  const { data: repo, isError, error } = useRepository(repoId);
  const startIndexing = useStartIndexing();

  const missing = !repoId || (isError && (error as ApiError)?.status === 404);
  if (missing) {
    return (
      <>
        <Link href="/dashboard" className="text-gm-base text-gm-muted">
          {OVERVIEW_COPY.back}
        </Link>
        <NotFound />
      </>
    );
  }

  if (!repo) {
    return (
      <Link href="/dashboard" className="text-gm-base text-gm-muted">
        {OVERVIEW_COPY.back}
      </Link>
    );
  }

  const state = overviewStateOf(repo);
  const chip = STATE_CHIP[state];
  const indexAction = STATE_INDEX_ACTION[state];

  return (
    <>
      <Link href="/dashboard" className="text-gm-base text-gm-muted">
        {OVERVIEW_COPY.back}
      </Link>

      <div className="flex flex-col gap-7">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex min-w-0 flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-gm-d-xl font-medium tracking-gm-tight text-gm-strong">
                {repo.fullName}
              </h1>
              {repo.isPrivate && (
                <span className="rounded-full border border-gm-line2 px-2 py-0.5 text-gm-2xs text-gm-muted">
                  {OVERVIEW_COPY.privateLabel}
                </span>
              )}
              <StatusChip tone={chip.tone}>{chip.label}</StatusChip>
            </div>

            {repo.description && (
              <p className="text-gm-md text-gm-muted">{repo.description}</p>
            )}

            <div className="flex flex-wrap gap-4 font-gm-mono text-gm-sm text-gm-faint">
              {repo.language && (
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={cn("size-2 rounded-full", languageDotClass(repo.language))}
                  />
                  {repo.language}
                </span>
              )}
              <span>{repo.defaultBranch}</span>
              {repo.htmlUrl && (
                <a
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-gm-link"
                >
                  {OVERVIEW_COPY.openOnGithub}
                </a>
              )}
            </div>
          </div>

          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            {canChat(state) && (
              <Link
                href={`/chat/${repo.id}`}
                className="flex h-11.5 flex-[1_1_100%] items-center justify-center gap-2 rounded-full bg-gm-cta-bg px-5.5 text-gm-base font-semibold text-gm-cta-fg sm:flex-initial"
              >
                {OVERVIEW_COPY.openChat} <span aria-hidden="true">→</span>
              </Link>
            )}
            {indexAction && (
              <button
                type="button"
                onClick={() => startIndexing.mutate(repo.id)}
                disabled={startIndexing.isPending}
                className={cn(
                  "flex h-11.5 flex-[1_1_100%] items-center justify-center gap-2 rounded-full px-5.5 text-gm-base font-semibold sm:flex-initial",
                  indexAction.primary
                    ? "bg-gm-cta-bg text-gm-cta-fg"
                    : "border border-gm-line2 text-gm-text"
                )}
              >
                {indexAction.label}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-4">
          <StatCard label={OVERVIEW_COPY.stats.files} value={filesStat(repo)} />
          <StatCard
            label={OVERVIEW_COPY.stats.chunks}
            value={repo.chunkCount.toLocaleString()}
          />
          <StatCard
            label={OVERVIEW_COPY.stats.indexed}
            value={lastIndexedStat(repo.indexedAt)}
          />
        </div>

        {state === "warning" && (
          <div
            role="status"
            className="flex gap-3.5 rounded-gm-xl border border-gm-warn-bd bg-gm-warn-bg px-4.5 py-4"
          >
            <AlertTriangleIcon className="mt-0.5 size-5 flex-none text-gm-warn-t" />
            <div className="flex flex-col gap-1">
              <span className="text-gm-md font-medium text-gm-warn-t">
                {OVERVIEW_COPY.warning.title}
              </span>
              <span className="text-gm-base leading-gm-relaxed text-gm-warn-t2">
                {repo.errorMessage}
              </span>
            </div>
          </div>
        )}

        <RepoIndexPanel state={state} repo={repo} />
      </div>
    </>
  );
}

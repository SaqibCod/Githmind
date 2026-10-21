import { ArcSpinner } from "@/components/icons/arc-spinner";
import { CheckIcon } from "@/components/icons/nav-icons";
import type { Repository } from "@/lib/api";

import {
  OVERVIEW_COPY,
  indexingDetail,
  percentOf,
  type OverviewState,
} from "./repo-overview-content";

function PanelHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-gm-d-xs font-medium tracking-gm-snug text-gm-strong">
      {children}
    </h2>
  );
}

/**
 * The gradient panel at the foot of the repo overview. It is the page's main
 * status display, so each index state gets its own layout rather than a shared
 * one with swapped text.
 */
export function RepoIndexPanel({
  state,
  repo,
}: {
  state: OverviewState;
  repo: Repository;
}) {
  return (
    <div className="flex animate-gm-rise-xs flex-col gap-5 rounded-gm-4xl border border-gm-line p-5.5 sm:p-8 gm-panel-surface">
      {state === "pending" && (
        <div className="flex flex-col items-start gap-3.5">
          <PanelHeading>{OVERVIEW_COPY.pending.title}</PanelHeading>
          <p className="max-w-130 text-gm-md leading-gm-loose text-gm-muted">
            {OVERVIEW_COPY.pending.body}
          </p>
        </div>
      )}

      {state === "listing" && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <ArcSpinner
              strokeWidth={2}
              className="size-5.5 flex-none animate-gm-spin-1s text-gm-vi-t"
            />
            <PanelHeading>{OVERVIEW_COPY.listing.title}</PanelHeading>
          </div>
          {/* indeterminate: no total is known yet, so the bar sweeps */}
          <div className="relative h-2.5 overflow-hidden rounded-full bg-gm-track">
            <div className="absolute top-0 left-0 h-full w-[30%] animate-gm-slide rounded-full gm-progress-fill" />
          </div>
          <p className="text-gm-base leading-gm-relaxed text-gm-muted">
            {OVERVIEW_COPY.listing.body}
          </p>
        </div>
      )}

      {state === "indexing" && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <PanelHeading>{OVERVIEW_COPY.indexing.title}</PanelHeading>
            <span className="font-gm-mono text-gm-base text-gm-vi-t">
              {percentOf(repo)}%
            </span>
          </div>
          <div
            className="h-2.5 overflow-hidden rounded-full bg-gm-track"
            role="progressbar"
            aria-valuenow={percentOf(repo)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full transition-[width] duration-800 ease-out gm-progress-fill"
              style={{ width: `${percentOf(repo)}%` }}
            />
          </div>
          <p className="text-gm-base leading-gm-relaxed text-gm-muted">
            {indexingDetail(repo)}
          </p>
        </div>
      )}

      {(state === "ready" || state === "warning") && (
        <div className="flex flex-col items-start gap-3.5">
          <div className="flex items-center gap-3">
            <span className="flex size-7 flex-none items-center justify-center rounded-full border border-gm-ok-bd bg-gm-ok-bg">
              <CheckIcon className="size-4 text-gm-ok-t" />
            </span>
            <PanelHeading>{OVERVIEW_COPY.ready.title}</PanelHeading>
          </div>
          <p className="max-w-130 text-gm-md leading-gm-loose text-gm-muted">
            {OVERVIEW_COPY.ready.body}
          </p>
        </div>
      )}

      {state === "failed" && (
        <div className="flex flex-col gap-3.5">
          <h2 className="text-gm-d-xs font-medium tracking-gm-snug text-gm-err-t">
            {OVERVIEW_COPY.failed.title}
          </h2>
          {/* raw server error: can be long, so it scrolls rather than
              stretching the panel */}
          <div
            role="alert"
            className="max-h-30 overflow-auto rounded-gm-md border border-gm-err-bd bg-gm-err-bg px-4 py-3.5 font-gm-mono text-gm-code leading-gm-loose break-words whitespace-pre-wrap text-gm-err-t"
          >
            {repo.errorMessage}
          </div>
        </div>
      )}
    </div>
  );
}

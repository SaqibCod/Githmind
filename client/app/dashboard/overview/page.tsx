import { Suspense } from "react";

import { RepoOverviewView } from "@/components/dashboard/repo-overview-view";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { RequireAuth } from "@/components/providers/require-auth";

/**
 * Repo overview, ported from docs/design/githMind UI Design.html → "githMind
 * Repo Overview".
 *
 * The repository is selected by `?repo=<id>`, read via useSearchParams, which
 * needs a Suspense boundary or the production prerender fails.
 */
export default function OverviewPage() {
  return (
    <RequireAuth>
      <DashboardShell>
        <Suspense fallback={null}>
          <RepoOverviewView />
        </Suspense>
      </DashboardShell>
    </RequireAuth>
  );
}

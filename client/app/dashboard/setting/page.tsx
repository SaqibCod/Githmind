import { SettingsView } from "@/components/dashboard/settings-view";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { RequireAuth } from "@/components/providers/require-auth";

/**
 * Settings, ported from docs/design/githMind UI Design.html → "githMind
 * Settings". The design caps this column at 880px, unlike the other app pages.
 */
export default function SettingsPage() {
  return (
    <RequireAuth>
      <DashboardShell mainClassName="max-w-220">
        <SettingsView />
      </DashboardShell>
    </RequireAuth>
  );
}

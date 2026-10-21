"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

import { AlertTriangleIcon } from "@/components/icons/alert-triangle-icon";
import { ArcSpinner } from "@/components/icons/arc-spinner";
import { SignOutIcon } from "@/components/icons/nav-icons";
import { UserAvatar } from "@/components/layout/user-avatar";
import { useCurrentUser, useLogout } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

import {
  CARD_DELAYS,
  GITHUB_PROFILE_URL,
  SETTINGS_COPY,
  THEME_OPTIONS,
} from "./settings-content";

function SettingsSection({
  title,
  id,
  delay,
  className,
  children,
}: {
  title: string;
  id: string;
  delay: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      style={{ animationDelay: delay }}
      className={cn(
        "flex animate-gm-rise-xs flex-col rounded-gm-3xl border border-gm-line bg-gm-card px-4.5 py-5.5 sm:p-7",
        className
      )}
    >
      <h2
        id={id}
        className="text-gm-sm font-medium tracking-gm-eyebrow text-gm-faint uppercase"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function ProfileSkeleton() {
  return (
    <div className="flex items-center gap-5" aria-busy="true" aria-label="Loading profile">
      <div className="size-18 animate-gm-pulse rounded-full bg-gm-skel" />
      <div className="flex flex-col gap-3">
        <div className="h-4.5 w-40 animate-gm-pulse rounded-gm-xs bg-gm-skel" />
        <div className="h-3.5 w-27.5 animate-gm-pulse rounded-gm-xs bg-gm-skel" />
      </div>
    </div>
  );
}

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-gm-sm text-gm-faint">{label}</dt>
      <dd className={cn("m-0 text-gm-md text-gm-text", mono && "font-gm-mono")}>
        {value}
      </dd>
    </div>
  );
}

export function SettingsView() {
  const { data: user, isLoading } = useCurrentUser();
  const logout = useLogout();
  const { theme, setTheme } = useTheme();

  // next-themes only knows the stored preference on the client, so the active
  // segment has to stay unset through SSR and the first paint. This reads
  // false on the server and true once hydrated, without a state-setting
  // effect.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const signingOut = logout.isPending;

  return (
    <>
      <div className="flex flex-col gap-1.5">
        <h1 className="text-gm-d-xl font-medium tracking-gm-tight text-gm-strong">
          {SETTINGS_COPY.heading}
        </h1>
        <p className="text-gm-md text-gm-muted">{SETTINGS_COPY.subheading}</p>
      </div>

      <SettingsSection
        id="gm-profile"
        title={SETTINGS_COPY.sections.profile}
        delay={CARD_DELAYS[0]}
        className="gap-6"
      >
        {isLoading || !user ? (
          <ProfileSkeleton />
        ) : (
          <>
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              {/* 76, not the design's 72: that avatar is content-box, so its
                  2px ring sits outside the 72px box. `size` here is the outer
                  box, and the ring eats back into it. */}
              <UserAvatar
                displayName={user.displayName}
                username={user.githubUsername}
                avatarUrl={user.avatarUrl}
                size={76}
                className="border-2 border-gm-line2 text-gm-d-sm"
              />
              <div className="flex min-w-0 flex-col gap-1">
                <span className="text-gm-d-2xs font-medium tracking-gm-snug text-gm-strong">
                  {user.displayName}
                </span>
                <span className="font-gm-mono text-gm-md text-gm-muted">
                  @{user.githubUsername}
                </span>
              </div>
            </div>

            <dl className="m-0 grid grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-x-6 gap-y-4 border-t border-gm-line pt-5">
              <Field label={SETTINGS_COPY.fields.displayName} value={user.displayName} />
              <Field label={SETTINGS_COPY.fields.username} value={user.githubUsername} mono />
              <Field label={SETTINGS_COPY.fields.githubId} value={user.githubId} mono />
            </dl>

            <p className="text-gm-sm leading-gm-loose text-gm-faint">
              {SETTINGS_COPY.readOnlyNote}{" "}
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
                className="text-gm-link underline"
              >
                {SETTINGS_COPY.readOnlyLink}
              </a>
              .
            </p>
          </>
        )}
      </SettingsSection>

      <SettingsSection
        id="gm-appearance"
        title={SETTINGS_COPY.sections.appearance}
        delay={CARD_DELAYS[1]}
        className="gap-4.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex max-w-105 flex-col gap-1">
            <span className="text-gm-lg font-medium text-gm-strong">
              {SETTINGS_COPY.theme.title}
            </span>
            <span className="text-gm-base leading-gm-relaxed text-gm-muted">
              {SETTINGS_COPY.theme.body}
            </span>
          </div>

          <div
            role="group"
            aria-label={SETTINGS_COPY.theme.title}
            className="inline-flex w-full gap-1 rounded-full border border-gm-line2 bg-gm-pill p-1 sm:w-auto"
          >
            {THEME_OPTIONS.map((option) => {
              const active = hydrated && theme === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTheme(option.value)}
                  className={cn(
                    "h-9 flex-1 rounded-full px-4 text-gm-sm font-medium sm:flex-none",
                    active ? "bg-gm-seg-on text-gm-seg-on-t" : "text-gm-muted"
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </SettingsSection>

      <SettingsSection
        id="gm-session"
        title={SETTINGS_COPY.sections.session}
        delay={CARD_DELAYS[2]}
        className="gap-4.5"
      >
        <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex max-w-110 flex-col gap-1">
            <span className="text-gm-lg font-medium text-gm-strong">
              {SETTINGS_COPY.session.title}
            </span>
            <span className="text-gm-base leading-gm-relaxed text-gm-muted">
              {SETTINGS_COPY.session.body}
            </span>
          </div>

          <button
            type="button"
            onClick={() => logout.mutate()}
            disabled={signingOut}
            aria-busy={signingOut}
            className="inline-flex h-11.5 w-full items-center justify-center gap-2.5 rounded-full border border-gm-line2 px-5.5 text-gm-base font-semibold text-gm-text disabled:opacity-70 sm:w-auto"
          >
            {signingOut ? (
              <ArcSpinner className="size-4" />
            ) : (
              <SignOutIcon className="size-4" />
            )}
            {signingOut ? SETTINGS_COPY.session.signingOut : SETTINGS_COPY.session.signOut}
          </button>
        </div>

        {logout.isError && (
          <div
            role="alert"
            className="flex gap-3 rounded-gm-lg border border-gm-err-bd bg-gm-err-bg px-4 py-3.5 text-gm-base leading-gm-normal text-gm-err-t"
          >
            <AlertTriangleIcon className="mt-0.5 size-4.5 flex-none" />
            <span>{SETTINGS_COPY.session.error}</span>
          </div>
        )}
      </SettingsSection>
    </>
  );
}

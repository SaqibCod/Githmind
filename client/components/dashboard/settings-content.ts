import type { User } from "@/lib/api";

/**
 * Copy and options for the settings screen, from the design export
 * (docs/design/githMind UI Design.html → "githMind Settings").
 *
 * The design's five states are: profile, no avatar, loading, signing out and
 * sign-out failed. All of them come from `useCurrentUser()` and `useLogout()`
 * plus next-themes — there is nothing to configure server-side, which is why
 * the page says the account details are read-only.
 */

export const SETTINGS_COPY = {
  heading: "Settings",
  subheading: "Your account details come from GitHub.",
  sections: {
    profile: "Profile",
    appearance: "Appearance",
    session: "Session",
  },
  fields: {
    displayName: "Display name",
    username: "GitHub username",
    githubId: "GitHub ID",
  },
  readOnlyNote: "These details cannot be edited here. To change them, update your profile on",
  readOnlyLink: "GitHub ↗",
  theme: {
    title: "Theme",
    body: "Saved in this browser only. System follows your device setting.",
  },
  session: {
    title: "Signed in with GitHub",
    body: "You stay signed in on this device for up to 7 days.",
    signOut: "Sign out",
    signingOut: "Signing out...",
    error: "We could not sign you out. Check your connection and try again.",
  },
} as const;

/** Matches next-themes' three settable values. */
export const THEME_OPTIONS = [
  { value: "system", label: "System" },
  { value: "dark", label: "Dark" },
  { value: "light", label: "Light" },
] as const;

/** The design staggers the three cards as they rise in. */
export const CARD_DELAYS = ["0s", "0.08s", "0.16s"] as const;

export const GITHUB_PROFILE_URL = "https://github.com/settings/profile";

/** Stand-in user, shaped like the API's `User`. */
export const PLACEHOLDER_USER: User = {
  id: "u1",
  githubId: "10482937",
  githubUsername: "saq",
  displayName: "Saq",
  avatarUrl: null,
};

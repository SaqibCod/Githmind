import type { ChatMessage, ChatSession, Citation } from "@/lib/api";

/**
 * Copy and placeholder data for the chat screen, from the design export
 * (docs/design/githMind UI Design.html → "githMind Chat").
 */

export const CHAT_COPY = {
  backToRepos: "← All repositories",
  newChat: "New chat",
  titleLabel: "Title (optional)",
  titleMax: 200,
  cancel: "Cancel",
  startChat: "Start chat",
  newestFirst: "Newest first",
  noSessions: "No chats yet for this repository.",
  chatsDrawer: "Chats",
  indexingOverview: "Indexing overview →",
  composerPlaceholder: "Ask about this repository",
  composerBusyPlaceholder: "Waiting for the answer...",
  disclaimer: "Answers come from the indexed code and can be wrong. Check the citations.",
  thinking: "Searching the repository",
  failed: {
    title: "The response was interrupted before it finished.",
    body: "Retrying sends your question again as a new message, so it will appear twice in this chat.",
    retry: "Retry",
  },
  empty: {
    title: "Start your first chat",
    body: (repo: string) =>
      `Ask anything about ${repo}. Every answer links back to the files it came from.`,
    action: "New chat",
  },
  blocked: {
    title: "Chat unlocks after indexing",
    body: "This repository has not finished indexing, so there is nothing to search yet.",
    action: "Go to indexing",
  },
} as const;

/** Prompt starters on the empty state. */
export const SUGGESTED_PROMPTS = [
  "How is the project structured?",
  "Where is authentication handled?",
  "What does the indexing job do?",
] as const;

/** "config/SecurityConfig.java:12-48", or a bare path when lines are absent.
 *  `CodeChunker` never sets line numbers today, so the bare form is the norm. */
export function citationLabel(citation: Citation) {
  const { filePath, startLine, endLine } = citation;
  if (startLine == null) return filePath;
  return endLine == null
    ? `${filePath}:${startLine}`
    : `${filePath}:${startLine}-${endLine}`;
}

/** Relative day label for a session row, e.g. "Today" / "Yesterday". */
export function sessionWhen(createdAt: string) {
  const then = new Date(createdAt);
  if (Number.isNaN(then.getTime())) return "";

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const dayMs = 24 * 60 * 60 * 1000;

  if (then >= startOfToday) return "Today";
  if (then >= new Date(startOfToday.getTime() - dayMs)) return "Yesterday";
  if (then >= new Date(startOfToday.getTime() - 7 * dayMs)) return "This week";
  return then.toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

/** Shaped like the API's `ChatSession`. */
export const PLACEHOLDER_SESSIONS: ChatSession[] = [
  { id: "s1", repositoryId: "1", title: "Auth flow", createdAt: new Date().toISOString() },
  {
    id: "s2",
    repositoryId: "1",
    title: "Billing webhooks",
    createdAt: new Date(Date.now() - 86_400_000).toISOString(),
  },
  {
    id: "s3",
    repositoryId: "1",
    title: "Chat with acme/payments-api",
    createdAt: new Date(Date.now() - 8 * 86_400_000).toISOString(),
  },
];

/** Shaped like the API's `ChatMessage`. */
export const PLACEHOLDER_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    role: "USER",
    content: "how does auth work?",
    citations: [],
    createdAt: new Date().toISOString(),
  },
  {
    id: "m2",
    role: "ASSISTANT",
    content:
      "Requests pass through a session filter. It reads the session cookie, loads the user, and rejects anything else with a `401`. Sign-in itself is handled by the GitHub OAuth success handler, which redirects back to the frontend once the session exists.\n\n```java\nif (session == null) {\n  response.setStatus(401);\n  return;\n}\n```",
    citations: [
      { filePath: "config/SecurityConfig.java", startLine: 12, endLine: 48, language: "java" },
      { filePath: "auth/SessionFilter.java", startLine: null, endLine: null, language: "java" },
      { filePath: "auth/OAuthSuccessHandler.java", startLine: 30, endLine: 71, language: "java" },
    ],
    createdAt: new Date().toISOString(),
  },
];

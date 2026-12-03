import Link from "next/link";

import { EmptyChatIcon, LockIcon } from "@/components/icons/chat-icons";

import { CHAT_COPY, SUGGESTED_PROMPTS } from "./chat-content";

const PANE =
  "flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-5 py-8 text-center sm:p-12";

/** No sessions yet for this repository. */
export function ChatEmptyState({
  repoName,
  onNewChat,
}: {
  repoName: string;
  onNewChat: () => void;
}) {
  return (
    <div className={`${PANE} gap-5`}>
      <EmptyChatIcon className="size-13" />
      <h1 className="text-gm-d-md font-medium tracking-gm-tight text-gm-strong">
        {CHAT_COPY.empty.title}
      </h1>
      <p className="max-w-110 text-gm-md leading-gm-loose text-gm-muted">
        {CHAT_COPY.empty.body(repoName)}
      </p>
      <button
        type="button"
        onClick={onNewChat}
        className="h-12 rounded-full bg-gm-cta-bg px-6.5 text-gm-md font-semibold text-gm-cta-fg"
      >
        {CHAT_COPY.empty.action}
      </button>
      <div className="flex max-w-140 flex-wrap justify-center gap-2.5 pt-2">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <span
            key={prompt}
            className="rounded-full border border-gm-line2 px-3.5 py-2.25 text-gm-sm text-gm-muted"
          >
            {prompt}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Repository is not READY, so there is nothing to retrieve against. */
export function ChatBlockedState({ repoId }: { repoId: string }) {
  return (
    <div className={`${PANE} gap-4.5`}>
      <span className="flex size-13 items-center justify-center rounded-gm-xl border border-gm-vi-bd bg-gm-vi-bg text-gm-vi-t">
        <LockIcon className="size-6" />
      </span>
      <h1 className="text-gm-d-smd font-medium tracking-gm-tight text-gm-strong">
        {CHAT_COPY.blocked.title}
      </h1>
      <p className="max-w-110 text-gm-md leading-gm-loose text-gm-muted">
        {CHAT_COPY.blocked.body}
      </p>
      <Link
        href={`/dashboard/overview?repo=${repoId}`}
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-gm-cta-bg px-6.5 text-gm-md font-semibold text-gm-cta-fg"
      >
        {CHAT_COPY.blocked.action} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

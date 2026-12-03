"use client";

import Link from "next/link";
import { useState } from "react";

import { PlusIcon } from "@/components/icons/chat-icons";
import { GithMindMark } from "@/components/icons/githmind-mark";
import { UserAvatar } from "@/components/layout/user-avatar";
import type { ChatSession, User } from "@/lib/api";
import { cn } from "@/lib/utils";

import { CHAT_COPY, sessionWhen } from "./chat-content";

/** Inline "new chat" form, revealed by the button above it. */
function NewChatForm({
  onCancel,
  onCreate,
  pending,
}: {
  onCancel: () => void;
  onCreate: (title: string) => void;
  pending: boolean;
}) {
  const [title, setTitle] = useState("");

  return (
    <div className="flex animate-gm-rise-2xs flex-col gap-2.5 rounded-gm-lg border border-gm-line2 bg-gm-card p-3.5">
      <label htmlFor="gm-chat-title" className="text-gm-xs text-gm-faint">
        {CHAT_COPY.titleLabel}
      </label>
      <input
        id="gm-chat-title"
        type="text"
        maxLength={CHAT_COPY.titleMax}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="h-10 rounded-gm-sm border border-gm-line2 bg-gm-pill px-3 text-gm-base text-gm-text outline-0"
      />
      <div className="flex items-center justify-between gap-2">
        <span className="font-gm-mono text-gm-xs text-gm-faint">
          {title.length} / {CHAT_COPY.titleMax}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="h-8.5 rounded-full border border-gm-line2 px-3 text-gm-sm text-gm-muted"
          >
            {CHAT_COPY.cancel}
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => onCreate(title.trim())}
            className="h-8.5 rounded-full bg-gm-cta-bg px-3.5 text-gm-sm font-semibold text-gm-cta-fg disabled:opacity-70"
          >
            {CHAT_COPY.startChat}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * The sessions rail. On desktop it is a fixed 300px column; below 640px the
 * design turns it into a drawer above the thread, toggled from the top bar,
 * so `open` controls visibility only at that width.
 */
export function ChatSessions({
  sessions,
  activeSessionId,
  onSelect,
  onCreate,
  creating,
  open,
  user,
}: {
  sessions: ChatSession[];
  activeSessionId: string | null;
  onSelect: (id: string) => void;
  onCreate: (title: string) => void;
  creating: boolean;
  open: boolean;
  user?: User;
}) {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <aside
      className={cn(
        "flex min-h-0 w-full max-h-85 flex-none flex-col border-b border-gm-line bg-gm-side sm:max-h-none sm:w-75 sm:border-r sm:border-b-0",
        !open && "hidden sm:flex"
      )}
    >
      <div className="hidden flex-col gap-4.5 px-5 pt-5.5 pb-3.5 sm:flex">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-gm-xl font-semibold text-gm-strong"
        >
          <GithMindMark className="size-6" />
          GithMind
        </Link>
        <Link href="/dashboard" className="text-gm-sm text-gm-muted">
          {CHAT_COPY.backToRepos}
        </Link>
      </div>

      <div className="flex flex-col gap-2.5 px-4 pt-2 pb-3">
        <button
          type="button"
          onClick={() => setFormOpen((v) => !v)}
          className="flex h-11 items-center justify-center gap-2 rounded-gm-md border border-gm-line2 bg-gm-pill text-gm-base font-medium text-gm-text"
        >
          <PlusIcon className="size-4" />
          {CHAT_COPY.newChat}
        </button>

        {formOpen && (
          <NewChatForm
            pending={creating}
            onCancel={() => setFormOpen(false)}
            onCreate={(title) => {
              onCreate(title);
              setFormOpen(false);
            }}
          />
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-3 pt-1 pb-4 gm-scroll-thin">
        {sessions.length > 0 ? (
          <>
            <div className="px-2 pt-2 pb-1.5 text-gm-2xs tracking-gm-eyebrow text-gm-faint uppercase">
              {CHAT_COPY.newestFirst}
            </div>
            {sessions.map((session) => {
              const active = session.id === activeSessionId;
              return (
                <button
                  key={session.id}
                  type="button"
                  onClick={() => onSelect(session.id)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex flex-col gap-0.5 rounded-gm-md px-3 py-2.5 text-left hover:bg-gm-nav-on",
                    active && "bg-gm-nav-on"
                  )}
                >
                  <span className="truncate text-gm-base font-medium text-gm-strong">
                    {session.title}
                  </span>
                  <span className="text-gm-xs text-gm-faint">
                    {sessionWhen(session.createdAt)}
                  </span>
                </button>
              );
            })}
          </>
        ) : (
          <div className="px-3 py-6 text-gm-base leading-gm-relaxed text-gm-faint">
            {CHAT_COPY.noSessions}
          </div>
        )}
      </div>

      <div className="hidden border-t border-gm-line px-4 pt-3 pb-4.5 sm:block">
        <div className="flex items-center gap-3 rounded-gm-lg p-2">
          <UserAvatar
            displayName={user?.displayName}
            username={user?.githubUsername ?? ""}
            avatarUrl={user?.avatarUrl}
            size={34}
            className="text-gm-xs"
          />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-gm-base font-medium text-gm-strong">
              {user?.displayName ?? " "}
            </span>
            <span className="truncate text-gm-xs text-gm-faint">
              {user ? `@${user.githubUsername}` : " "}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}

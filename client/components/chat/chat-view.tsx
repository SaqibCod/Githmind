"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ArrowLeftIcon, ChatBubbleIcon } from "@/components/icons/chat-icons";
import { StatusChip } from "@/components/dashboard/status-chip";
import {
  useChatMessages,
  useChatSessions,
  useCreateChatSession,
  useStreamChat,
} from "@/hooks/use-chat";
import { useCurrentUser } from "@/hooks/use-auth";
import { useRepository } from "@/hooks/use-repos";

import { ChatComposer } from "./chat-composer";
import { CHAT_COPY } from "./chat-content";
import { ChatBlockedState, ChatEmptyState } from "./chat-empty-states";
import { ChatSessions } from "./chat-sessions";
import {
  AssistantTurn,
  FailedTurn,
  StreamingTurn,
  ThinkingTurn,
  UserBubble,
} from "./chat-thread";

export function ChatView({ repoId }: { repoId: string }) {
  const { data: user } = useCurrentUser();
  const { data: repo } = useRepository(repoId);
  const { data: sessions } = useChatSessions(repoId);
  const createSession = useCreateChatSession(repoId);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const sessionList = sessions ?? [];
  // default to the newest session once the list arrives
  const activeSessionId = activeId ?? sessionList[0]?.id ?? null;

  const { data: messages } = useChatMessages(activeSessionId);
  const { send, stop, streaming, streamText } = useStreamChat(activeSessionId);

  const thread = messages ?? [];
  const lastMessage = thread[thread.length - 1];

  // The backend only persists the assistant row once the stream completes, so
  // a turn that ends with the user's own message is one that never finished.
  const lastTurnFailed = !streaming && lastMessage?.role === "USER";

  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [thread.length, streamText]);

  const ready = repo?.indexStatus === "READY";
  const hasSessions = sessionList.length > 0;

  function startSession(title: string) {
    createSession.mutate(title || undefined, {
      onSuccess: (session) => {
        setActiveId(session.id);
        setDrawerOpen(false);
      },
    });
  }

  return (
    <div className="gm-motion gm-app-tone gm-chat-tone flex h-svh flex-col overflow-hidden font-gm-sans text-gm-text sm:flex-row gm-app-glow">
      {/* mobile-only top bar; the desktop header lives inside the thread pane */}
      <div className="flex flex-none items-center gap-3 border-b border-gm-line bg-gm-side px-3 py-2.5 sm:hidden">
        <Link
          href="/dashboard"
          aria-label="Back to repositories"
          className="flex size-10 items-center justify-center rounded-gm-md text-gm-muted"
        >
          <ArrowLeftIcon className="size-5" />
        </Link>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-gm-md font-medium text-gm-strong">
            {repo?.fullName ?? " "}
          </span>
          <span className="text-gm-xs text-gm-ok-t">{ready ? "Ready" : ""}</span>
        </div>
        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          aria-expanded={drawerOpen}
          className="flex h-10 items-center gap-2 rounded-full border border-gm-line2 bg-gm-pill px-3.5 text-gm-sm font-medium text-gm-text"
        >
          <ChatBubbleIcon className="size-4" />
          {CHAT_COPY.chatsDrawer}
        </button>
      </div>

      <ChatSessions
        sessions={sessionList}
        activeSessionId={activeSessionId}
        onSelect={(id) => {
          setActiveId(id);
          setDrawerOpen(false);
        }}
        onCreate={startSession}
        creating={createSession.isPending}
        open={drawerOpen}
        user={user}
      />

      <section className="flex min-h-0 min-w-0 flex-1 flex-col">
        <header className="hidden flex-none flex-wrap items-center justify-between gap-3 border-b border-gm-line px-8 py-4 sm:flex">
          <div className="flex min-w-0 items-center gap-3">
            <span className="text-gm-lg font-medium text-gm-strong">
              {repo?.fullName ?? " "}
            </span>
            {/* py-0.75: the chat header sets this chip 1px tighter than the
                repositories list and repo overview do */}
            {repo && (
              <StatusChip tone={ready ? "ok" : "vi"} className="py-0.75">
                {repo.indexStatus}
              </StatusChip>
            )}
          </div>
          <Link
            href={`/dashboard/overview?repo=${repoId}`}
            className="text-gm-sm text-gm-link"
          >
            {CHAT_COPY.indexingOverview}
          </Link>
        </header>

        {!ready && repo ? (
          <ChatBlockedState repoId={repoId} />
        ) : !hasSessions ? (
          <ChatEmptyState
            repoName={repo?.fullName ?? "this repository"}
            onNewChat={() => startSession("")}
          />
        ) : (
          <>
            <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto gm-scroll-thin">
              <div className="mx-auto flex max-w-195 flex-col gap-5.5 px-4 py-5 sm:gap-7.5 sm:p-8">
                {thread.map((message) =>
                  message.role === "USER" ? (
                    <UserBubble key={message.id} content={message.content} />
                  ) : (
                    <AssistantTurn key={message.id} message={message} />
                  )
                )}

                {streaming && !streamText && <ThinkingTurn />}
                {streaming && streamText && <StreamingTurn text={streamText} />}
                {lastTurnFailed && (
                  <FailedTurn onRetry={() => send(lastMessage.content)} />
                )}
              </div>
            </div>

            <ChatComposer busy={streaming} onSend={send} onStop={stop} />
          </>
        )}
      </section>
    </div>
  );
}

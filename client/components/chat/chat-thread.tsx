import { AlertTriangleIcon } from "@/components/icons/alert-triangle-icon";
import { FileIcon, HexOutlineIcon } from "@/components/icons/chat-icons";
import type { ChatMessage, Citation } from "@/lib/api";

import { ChatMarkdown } from "./chat-markdown";
import { CHAT_COPY, citationLabel } from "./chat-content";

/** Small hexagon badge that marks every assistant turn. */
function AssistantAvatar() {
  return (
    <span
      aria-hidden="true"
      // size-7.5 (30px) = the design's 28px content box plus its 1px border,
      // which sits outside the box there
      className="flex size-7.5 flex-none items-center justify-center rounded-gm-sm border border-gm-line2"
    >
      <HexOutlineIcon className="size-4" />
    </span>
  );
}

function CitationChips({ citations }: { citations: Citation[] }) {
  if (citations.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {citations.map((citation, i) => (
        <span
          key={`${citation.filePath}-${i}`}
          className="inline-flex items-center gap-1.5 rounded-gm-xs border border-gm-chip-bd bg-gm-chip-bg px-2.5 py-1.5 font-gm-mono text-gm-xs text-gm-chip-fg"
        >
          <FileIcon className="size-3.25 flex-none" />
          {citationLabel(citation)}
        </span>
      ))}
    </div>
  );
}

export function UserBubble({ content }: { content: string }) {
  return (
    <div className="max-w-[80%] self-end rounded-[18px_18px_4px_18px] bg-gm-bub px-4 py-3 text-gm-md leading-gm-relaxed text-gm-strong">
      {content}
    </div>
  );
}

export function AssistantTurn({ message }: { message: ChatMessage }) {
  return (
    <div className="flex gap-3.5">
      <AssistantAvatar />
      <div className="flex min-w-0 flex-col gap-3.5">
        <ChatMarkdown content={message.content} className="gm-prose" />
        <CitationChips citations={message.citations} />
      </div>
    </div>
  );
}

/** Between sending and the first token: the retrieval step. */
export function ThinkingTurn() {
  return (
    <div className="flex items-center gap-3.5" role="status" aria-label="Thinking">
      <AssistantAvatar />
      <div className="flex items-center gap-2.5 text-gm-base text-gm-muted">
        {CHAT_COPY.thinking}
        <span className="inline-flex gap-1" aria-hidden="true">
          {["0s", "0.2s", "0.4s"].map((delay) => (
            <span
              key={delay}
              className="size-1.25 animate-gm-dots-soft rounded-full bg-gm-accent"
              style={{ animationDelay: delay }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

/**
 * Tokens arriving. Citations only exist on the persisted assistant row, which
 * the backend saves after the stream completes, so the design shows skeleton
 * chips in their place meanwhile.
 */
export function StreamingTurn({ text }: { text: string }) {
  return (
    <div className="flex gap-3.5">
      <AssistantAvatar />
      <div className="flex min-w-0 flex-col gap-3.5">
        <div className="gm-prose">
          <ChatMarkdown content={text} isStreaming />
          <span
            aria-hidden="true"
            className="ml-0.75 inline-block h-4.25 w-2 animate-gm-blink bg-gm-accent align-[-3px]"
          />
        </div>
        <div className="flex min-h-8 flex-wrap gap-2" aria-hidden="true">
          <span className="h-7.5 w-47.5 animate-gm-pulse-soft rounded-gm-xs bg-gm-track" />
          <span
            className="h-7.5 w-37.5 animate-gm-pulse-soft rounded-gm-xs bg-gm-track"
            style={{ animationDelay: "0.2s" }}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * A turn that ended without a `done` frame. The backend only persists the
 * assistant row on completion, so nothing was saved — retrying re-sends the
 * question as a brand new message, which is what the copy warns about.
 */
export function FailedTurn({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-gm-xl border border-gm-err-bd bg-gm-err-bg px-4.5 py-4"
    >
      <div className="flex items-start gap-3 text-gm-err-t">
        <AlertTriangleIcon className="mt-0.5 size-4.5 flex-none" />
        <div className="flex flex-col gap-1">
          <span className="text-gm-md font-medium">{CHAT_COPY.failed.title}</span>
          <span className="text-gm-sm leading-gm-relaxed opacity-90">
            {CHAT_COPY.failed.body}
          </span>
        </div>
      </div>
      <div>
        <button
          type="button"
          onClick={onRetry}
          className="h-9.5 rounded-full border border-gm-err-bd px-4.5 text-gm-sm font-semibold text-gm-err-t"
        >
          {CHAT_COPY.failed.retry}
        </button>
      </div>
    </div>
  );
}

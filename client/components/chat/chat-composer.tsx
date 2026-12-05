"use client";

import { useRef, useState } from "react";

import { SendIcon, StopIcon } from "@/components/icons/chat-icons";

import { CHAT_COPY } from "./chat-content";

/**
 * The message box. Enter sends, Shift+Enter inserts a newline, and the
 * textarea grows with its content up to a cap before scrolling.
 */
export function ChatComposer({
  busy,
  onSend,
  onStop,
}: {
  busy: boolean;
  onSend: (text: string) => void;
  onStop: () => void;
}) {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

  function resize(el: HTMLTextAreaElement) {
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }

  function submit() {
    const text = value.trim();
    if (!text || busy) return;
    onSend(text);
    setValue("");
    if (ref.current) {
      // clear the inline height so the base class governs again
      ref.current.style.height = "";
    }
  }

  return (
    <div className="flex-none px-3 pt-2.5 pb-3.5 sm:px-8 sm:pt-3 sm:pb-5.5">
      <div className="mx-auto flex max-w-195 flex-col gap-2.5">
        <div
          className="flex items-end gap-2.5 rounded-gm-4xl border border-gm-line2 bg-gm-card py-2.5 pr-2.5 pl-4.5"
          style={busy ? { opacity: 0.7 } : undefined}
        >
          <textarea
            ref={ref}
            rows={1}
            value={value}
            disabled={busy}
            aria-label="Ask a question about this repository"
            placeholder={
              busy ? CHAT_COPY.composerBusyPlaceholder : CHAT_COPY.composerPlaceholder
            }
            onChange={(e) => {
              setValue(e.target.value);
              resize(e.target);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            /* h-10 (40px) = the design's 24px content box plus its 8px
               vertical padding, which is outside the box there */
            className="h-10 min-w-0 flex-1 resize-none border-0 bg-transparent py-2 text-gm-md leading-gm-normal text-gm-text outline-0"
          />

          {busy ? (
            <button
              type="button"
              onClick={onStop}
              aria-label="Stop generating"
              className="flex size-11 flex-none items-center justify-center rounded-full border border-gm-line2 text-gm-text"
            >
              <StopIcon className="size-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              aria-label="Send message"
              className="flex size-11 flex-none items-center justify-center rounded-full bg-gm-cta-bg text-gm-cta-fg"
            >
              <SendIcon className="size-4.5" />
            </button>
          )}
        </div>

        <p className="m-0 text-center text-gm-xs text-gm-faint">{CHAT_COPY.disclaimer}</p>
      </div>
    </div>
  );
}

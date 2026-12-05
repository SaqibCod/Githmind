import type { SVGProps } from "react";

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "1.8",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ArrowLeftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps} {...props}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

/** Opens the sessions drawer on mobile. */
export function ChatBubbleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps} {...props}>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.5A8 8 0 1 1 21 12Z" />
    </svg>
  );
}

export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps} strokeLinejoin={undefined} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

/**
 * The assistant's avatar: just the bare hexagon outline, without the coloured
 * facets of the full `GithMindMark`.
 */
export function HexOutlineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <polygon
        points="12,2 21,7 21,17 12,22 3,17 3,7"
        fill="none"
        strokeWidth="1.8"
        className="stroke-gm-logo-ring"
      />
    </svg>
  );
}

/** Citation chip leader. */
export function FileIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps} {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5" />
    </svg>
  );
}

/** Stop generating — a filled rounded square. */
export function StopIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <rect x="5" y="5" width="14" height="14" rx="2.5" />
    </svg>
  );
}

/** Send — an upward arrow. */
export function SendIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps} strokeWidth="2.2" {...props}>
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

/** Chat is locked until indexing finishes. */
export function LockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...strokeProps} {...props}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

/**
 * Chat's empty-state glyph. Same wireframe hexagon as the repositories list's
 * `EmptyRepoIcon`, but the design tints this one amber and violet rather than
 * leaving it grey.
 */
export function EmptyChatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <polygon
        points="12,2 21,7 21,17 12,22 3,17 3,7"
        fill="none"
        strokeWidth="1.2"
        className="stroke-gm-logo-ring"
      />
      <path
        d="M3 7l9 5 9-5M12 12v10"
        fill="none"
        strokeWidth="1.2"
        className="stroke-gm-violet"
      />
    </svg>
  );
}

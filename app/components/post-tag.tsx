"use client";

import Link from "next/link";

export default function PostTag({ tag, onTagClick }: { tag: string; onTagClick?: (tag: string) => void }) {
  return (
    <Link
      href={`/blog?tags=${encodeURIComponent(tag)}`}
      // On the Blog page, clicking a tag should update the filter without navigating.
      // But someone holding Ctrl/Cmd wants to open the link in a new tab instead.
      // Calling preventDefault() would stop that, so we only cancel normal clicks.
      // Outside the Blog page, no filter handler is supplied and the link works normally.
      onClick={(event) => {
        // Only intercept the click if a filter handler exists and the event hasn't already been handled.
        if (!onTagClick || event.defaultPrevented) return;

        // button === 0 means the main mouse button (usually left-click).
        const isPrimaryClick = event.button === 0;

        const hasModifierKey = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

        // If a modifier key is held or this isn't a primary click, exit without
        // calling preventDefault(), so actions like Ctrl/Cmd-click still open a new tab.
        if (!isPrimaryClick || hasModifierKey) return;

        // Update the Blog filter without navigating away.
        event.preventDefault();
        onTagClick(tag);
      }}
      aria-label={`View posts tagged ${tag}`}
      className="rounded-lg bg-zinc-100 px-2.5 py-0.5 text-[13px] text-zinc-600 transition-colors duration-150 hover:bg-zinc-200 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-zinc-100 motion-reduce:transition-none"
    >
      {tag}
    </Link>
  );
}

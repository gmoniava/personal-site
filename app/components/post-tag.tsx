"use client";

import Link from "next/link";
import { topics } from "app/topics";

export default function PostTag({ tag, onTagClick }: { tag: string; onTagClick?: (tag: string) => void }) {
  const label = topics.find((topic) => topic.value === tag)?.label ?? tag;

  return (
    <Link
      href={`/blog?tags=${encodeURIComponent(tag)}`}
      // On the Blog page, clicking a tag filters the posts in place.
      // On other pages, it opens the Blog page with that tag selected.
      //
      // In both cases, Ctrl/Cmd + click should still open a new tab.
      onClick={(event) => {
        // If onTagClick is missing, follow the link.
        // If another handler already canceled the click, leave it alone.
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
      aria-label={`View posts tagged ${label}`}
      className="rounded-lg bg-zinc-100 px-2.5 py-0.5 text-[13px] text-zinc-600 transition-colors duration-150 hover:bg-zinc-200 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 dark:hover:text-zinc-100 motion-reduce:transition-none"
    >
      {label}
    </Link>
  );
}

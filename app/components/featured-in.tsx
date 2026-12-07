"use client";

import { useState } from "react";
import ExternalLinkIcon from "./external-link-icon";

export type Publication = { title: string; url: string };

type FeaturedInProps = {
  publications?: Publication[];
  /** Maximum entries shown when collapsed. Omit to show all entries. */
  limit?: number;
};

export default function FeaturedIn({ publications, limit }: FeaturedInProps) {
  const [expanded, setExpanded] = useState(false);

  if (!publications?.length) return null;

  const visibleCount =
    limit !== undefined && Number.isFinite(limit)
      ? Math.max(1, Math.floor(limit))
      : publications.length;
  const hiddenCount = publications.length - visibleCount;
  const visiblePublications = expanded ? publications : publications.slice(0, visibleCount);

  return (
    <p className="mt-1 flex items-baseline gap-1 text-sm text-neutral-600 dark:text-neutral-400">
      <span>
        Featured in{" "}
        {visiblePublications.map((feature, index) => (
          <span key={feature.url}>
            {index > 0 && " & "}
            <a
              href={feature.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 text-blue-600 dark:text-blue-400 underline underline-offset-2 decoration-[0.1em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {feature.title}
              <ExternalLinkIcon />
            </a>
          </span>
        ))}
        {hiddenCount > 0 && (
          <>
            {expanded ? " " : " & "}
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
              className="cursor-pointer underline underline-offset-2 decoration-[0.1em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {expanded ? "Show less" : `${hiddenCount} more`}
            </button>
          </>
        )}
      </span>
    </p>
  );
}

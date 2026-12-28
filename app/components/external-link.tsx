import type { ReactNode } from "react";
import ExternalLinkIcon from "./external-link-icon";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
};

export default function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 text-blue-600 dark:text-blue-400 underline transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      {children}
      <ExternalLinkIcon />
    </a>
  );
}

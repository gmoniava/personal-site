import Link from "next/link";
import ClientSideEmail from "app/components/client/client-side-email";
import ExternalLinkIcon from "app/components/external-link-icon";

export default function Page() {
  return (
    <div>
      <h1 className="mb-4 font-semibold">Hi, I’m Giorgi.</h1>
      <p className="mb-4 leading-relaxed">
         I'm a software developer based in Tbilisi, Georgia, with over a decade of experience in front-end development. I also hold an MSc in Computer Science and Engineering (Information Security Technology track) from Eindhoven University of Technology (TU/e).
      </p>
      <p className="mb-4 leading-relaxed">
        For now, this site is mainly a blog where I write mostly about software development.
      </p>
      <p className="mb-8">
        <Link href="/blog" className="inline-flex items-center gap-0.5 text-blue-600 dark:text-blue-400 underline">
          Read my blog
          <svg
            width="12"
            height="12"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
            className="shrink-0"
          >
            <path d="M2 7h10M8 3l4 4-4 4" />
          </svg>
        </Link>
      </p>
      <ClientSideEmail />
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        {[
          { label: "GitHub", href: "https://github.com/gmoniava" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/giorgi-moniava-1797a42" },
          { label: "Stack Overflow", href: "https://stackoverflow.com/users/3963067/gmoniava" },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-blue-600 dark:text-blue-400 underline"
          >
            {label}
            <ExternalLinkIcon />
          </a>
        ))}
      </div>
    </div>
  );
}

import { collectHeadings } from "app/server/headings";
import { TableOfContents, type Section } from "app/components/client/table-of-contents";
import Link from "next/link";
import Image from "next/image";
import { compileMDX } from "next-mdx-remote/rsc";
import { highlight } from "sugar-high";
import React from "react";
import { Note } from "app/components/note";
import TreeWithDescriptions from "app/components/client/tree-with-descriptions";

const Alert = ({ type = "info", children }) => {
  const baseStyle = "px-4 py-3 rounded-md mb-4 border";

  const typeStyles = {
    info: "bg-blue-100  text-blue-800  border-blue-500 dark:bg-blue-700  dark:text-white  dark:border-blue-400",
    success: "bg-green-100 text-green-800 border-green-500 dark:bg-green-700 dark:text-white dark:border-green-400",
    warning:
      "bg-yellow-100 text-yellow-800 border-yellow-500 dark:bg-yellow-600 dark:text-white dark:border-yellow-400",
    error: "bg-red-100   text-red-800   border-red-500  dark:bg-red-700   dark:text-white  dark:border-red-400",
  };

  return <div className={`${baseStyle} ${typeStyles[type]}`}>{children}</div>;
};

function Table({ data }) {
  let headers = data.headers.map((header, index) => <th key={index}>{header}</th>);
  let rows = data.rows.map((row, index) => (
    <tr key={index}>
      {row.map((cell, cellIndex) => (
        <td key={cellIndex}>{cell}</td>
      ))}
    </tr>
  ));

  return (
    <table>
      <thead>
        <tr>{headers}</tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}

// Use Next.js for pages on this site, let the browser jump to headings,
// and open external links in a new tab.
function CustomLink(props) {
  let href = props.href;

  if (href.startsWith("/")) {
    return (
      <Link href={href} {...props}>
        {props.children}
      </Link>
    );
  }

  if (href.startsWith("#")) {
    return <a {...props} />;
  }

  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

function RoundedImage(props) {
  return <Image alt={props.alt} className="rounded-lg" {...props} />;
}

function Code({ children, isBlock, ...props }) {
  return (
    <code className="font-mono bg-zinc-100 dark:bg-neutral-800 dark:text-neutral-100" {...props}>
      {children}
    </code>
  );
}

function Pre({ children, ...props }) {
  const codeChild = React.Children.only(children);
  // Windows uses two characters (\r\n) for one line break. Sugar-high separates them
  // in its HTML, so the browser shows two breaks. Convert them to one \n first;
  // Linux line breaks are already \n and stay unchanged.
  const codeString = codeChild.props.children.replace(/\r\n?/g, "\n");

  const highlightedHTML = highlight(codeString);

  return <pre {...props} className="" dangerouslySetInnerHTML={{ __html: highlightedHTML }} />;
}

// The # beside a heading and its table of contents link both use the ID
// assigned by collectHeadings, so either link takes you to the same place.
function createHeading(level: number) {
  const Tag = (`h${level}`) as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  return function Heading({ id, children }: React.ComponentProps<"h2">) {
    return (
      <Tag id={id} className="scroll-mt-8">
        <a href={`#${id}`} className="anchor" aria-label="Link to section" />
        {children}
      </Tag>
    );
  };
}

function Blockquote(props) {
  return <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600" {...props} />;
}

// Tell MDX which React components to use for standard tags and custom elements like <Note>.
let components = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  Image: RoundedImage,
  a: CustomLink,
  pre: Pre,
  code: Code,
  Code,
  Table,
  blockquote: Blockquote,
  TreeWithDescriptions,
  Alert,
  Note,
};

// As compileMDX processes the post, collectHeadings saves each heading's title, ID and level in sections.
// The table of contents uses the title as the link text, the ID to jump to the heading,
// and the level to indent subsections.
export async function CustomMDX(props: { source: string; components?: Record<string, any> }) {
  const sections: Section[] = [];
  const { content } = await compileMDX({
    source: props.source,
    components: { ...components, ...(props.components || {}) },
    options: {
      mdxOptions: { rehypePlugins: [() => collectHeadings(sections)] },
      blockJS: false,
      blockDangerousJS: true,
      parseFrontmatter: true,
    },
  });

  return (
    <div className="relative mt-8">
      {sections.length > 0 && <TableOfContents sections={sections} />}
      <article className="prose">{content}</article>
    </div>
  );
}

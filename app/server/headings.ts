import type { Section } from "app/components/client/table-of-contents";

// Turn a heading like "Setup & Testing" into "setup-and-testing" for the URL.
function slugify(str: string) {
  return str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/&/g, "-and-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

type PostNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  value?: string;
  children?: PostNode[];
};

// In "Background on <code>useActionState</code>", part of the title is inside <code>.
// Join the text inside and outside the tags so the link reads "Background on useActionState".
function headingText(node: PostNode): string {
  if (node.type === "text") return node.value ?? "";
  return node.children?.map(headingText).join("") ?? "";
}

// Give each heading a unique ID within this post. Otherwise, two links named
// "Setup" would both jump to the first one. Now they point to #setup and #setup-2.
export function collectHeadings(sections: Section[]) {
  const ids = new Set<string>();

  // Start with the whole post and look inside each element in reading order.
  // This also finds headings inside a blockquote or another container.
  function visit(node: PostNode) {
    if (node.type === "element" && node.tagName && /^h[1-6]$/.test(node.tagName)) {
      const title = headingText(node).trim();
      const level = Number(node.tagName[1]);
      const base = slugify(title) || "section";
      let id = base;
      for (let suffix = 2; ids.has(id); suffix++) id = base + "-" + suffix;
      ids.add(id);
      node.properties = { ...node.properties, id };
      if (title) sections.push({ id, title, level });
    }
    node.children?.forEach(visit);
  }

  return visit;
}

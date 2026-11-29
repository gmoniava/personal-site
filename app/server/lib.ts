import fs from "fs";
import path from "path";
import { parse } from "yaml";
import type { Publication } from "app/components/featured-in";

type Metadata = {
  title: string;
  date: string;
  lastUpdated?: string;
  summary: string;
  image?: string;
  tags: string[];
  featuredIn?: Publication[];
};

function parseFrontmatter(fileContent: string) {
  // Regex to find content between --- and --- (the frontmatter block)
  let frontmatterRegex = /---\s*([\s\S]*?)\s*---/;

  // Execute regex to get frontmatter block
  let match = frontmatterRegex.exec(fileContent);

  // Extract frontmatter text (inside the --- lines)
  let frontMatterBlock = match![1];

  // Remove frontmatter block from file content to get main content
  let content = fileContent.replace(frontmatterRegex, "").trim();

  const metadata = parse(frontMatterBlock) as Metadata;

  // Return parsed metadata and remaining content
  return { metadata: metadata as Metadata, content };
}

function getMDXFiles(dir) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath) {
  let rawContent = fs.readFileSync(filePath, "utf-8");
  return parseFrontmatter(rawContent);
}

function getMDXData(dir) {
  // Get all MDX files in the specified directory
  let mdxFiles = getMDXFiles(dir);

  // Read each MDX file, parse its frontmatter and content
  return mdxFiles.map((file) => {
    let { metadata, content } = readMDXFile(path.join(dir, file));
    let slug = path.basename(file, path.extname(file));

    return {
      metadata,
      slug,
      content,
    };
  });
}

export function getBlogPosts() {
  const postsDir = path.join(process.cwd(), "app", "blog", "posts");
  const allPosts = getMDXData(postsDir);

  return { posts: allPosts, total: allPosts.length };
}

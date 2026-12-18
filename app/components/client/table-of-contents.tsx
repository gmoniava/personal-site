"use client";

import { useEffect, useRef, useState } from "react";

export type Section = { id: string; title: string; level: number };

export function TableOfContents({ sections }: { sections: Section[] }) {
  const [currentSectionId, setCurrentSectionId] = useState("");
  const sidebar = useRef<HTMLElement>(null);
  const baseLevel = Math.min(...sections.map(({ level }) => level));

  // The server gives us the headings in reading order. In the browser, we use
  // their positions to decide which link in "On this page" should change color.
  useEffect(() => {
    const headings = sections
      .map(({ id }) => document.getElementById(id))
      .filter((heading): heading is HTMLElement => heading !== null);
    const lastHeading = headings.at(-1);
    if (!lastHeading) return;

    // Picture a line 48px below the top of the screen. The last heading above it is current.
    // The final headings may never get that high, so we lower the line as we run out of page.
    // If the last heading will stop at 300px and we have 100px left to scroll, the line is at 200px.
    const updateCurrentSection = () => {
      const remaining = Math.max(0, document.documentElement.scrollHeight - window.innerHeight - window.scrollY);
      const lastTopAtBottom = lastHeading.getBoundingClientRect().top - remaining;
      const readingLine = Math.max(48, lastTopAtBottom - remaining);
      const currentHeading = headings.findLast((heading) => heading.getBoundingClientRect().top <= readingLine);

      // When the URL ends in #notes, :target matches the Notes heading.
      // Prefer that heading if it landed 32px from the top (scroll-mt-8)
      // or if the browser reached the bottom before it could get there.
      const target = headings.find((heading) => heading.matches(":target"));
      if (target) {
        const top = target.getBoundingClientRect().top;
        if (Math.abs(top - 32) <= 1 || (remaining <= 1 && top >= 0)) {
          setCurrentSectionId(target.id);
          return;
        }
      }
      setCurrentSectionId(currentHeading?.id ?? "");
    };

    // Check on page load and whenever scrolling or resizing moves the headings.
    // Listen for hashchange too. Near the bottom, clicking a different link can
    // change the URL from #notes to #conclusion without moving the page.
    updateCurrentSection();
    window.addEventListener("scroll", updateCurrentSection, { passive: true });
    window.addEventListener("resize", updateCurrentSection);
    window.addEventListener("hashchange", updateCurrentSection);
    return () => {
      window.removeEventListener("scroll", updateCurrentSection);
      window.removeEventListener("resize", updateCurrentSection);
      window.removeEventListener("hashchange", updateCurrentSection);
    };
  }, [sections]);

  // A long list of links can scroll separately from the article. Keep the current
  // link in view, even when resizing the window leaves less room for the list.
  useEffect(() => {
    function showCurrentLink() {
      const nav = sidebar.current;
      if (!nav) return;
      const link = nav.querySelector<HTMLElement>('[aria-current="location"]');
      if (!link) {
        nav.scrollTop = 0;
        return;
      }

      const bottom = link.offsetTop + link.offsetHeight;
      if (link.offsetTop < nav.scrollTop) nav.scrollTop = link.offsetTop;
      else if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTop = bottom - nav.clientHeight;
    }

    showCurrentLink();
    window.addEventListener("resize", showCurrentLink);
    return () => window.removeEventListener("resize", showCurrentLink);
  }, [currentSectionId]);

  // Each heading gets a link. An h3 sits one step farther right than an h2.
  // aria-current tells screen readers which section is current and lets CSS
  // change the color of that link's text and left border.
  const links = sections.map(({ id, title, level }) => (
    <a
      key={id}
      href={`#${id}`}
      aria-current={id === currentSectionId ? "location" : undefined}
      style={{ paddingLeft: `${(level - baseLevel + 1) * 0.875}rem` }}
      className="block border-l border-neutral-200 py-1 text-sm text-neutral-500 [overflow-wrap:anywhere] hover:text-neutral-900 aria-[current=location]:border-current aria-[current=location]:text-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:hover:text-white dark:aria-[current=location]:border-current dark:aria-[current=location]:text-white"
    >
      {title}
    </a>
  ));

  return (
    <>
      {/* The sidebar spans the article's height so the sticky links stop before the footer. */}
      <aside className="absolute inset-y-0 left-full ml-12 hidden w-56 xl:block">
        <nav ref={sidebar} aria-label="Table of contents" className="sticky top-8 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <p className="mb-3 text-sm font-medium">On this page</p>
          {links}
        </nav>
      </aside>
      {/* On smaller screens, <details> lets readers expand the same links above the article. */}
      <details className="mb-6 xl:hidden">
        <summary className="cursor-pointer text-sm font-medium">On this page</summary>
        <nav aria-label="Table of contents" className="mt-3">{links}</nav>
      </details>
    </>
  );
}

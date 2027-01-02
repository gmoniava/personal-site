"use client";

import React, { useId } from "react";
import Select, { components, type ControlProps } from "react-select";
import { topics } from "app/topics";
import constants from "app/constants";
import { Note } from "../note";
import PostPreview from "../post-preview";
import Pagination from "./pagination";

type Topic = (typeof topics)[number];

function SelectControlWithSearchIcon(props: ControlProps<Topic, true>) {
  if (!props.selectProps.isSearchable) return <components.Control {...props} />;

  return (
    <components.Control {...props}>
      <svg
        aria-hidden="true"
        className="size-4 shrink-0 text-neutral-500 dark:text-neutral-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <circle cx="10.5" cy="10.5" r="7.5" />
        <path d="m16 16 5 5" />
      </svg>
      {props.children}
    </components.Control>
  );
}

export default function BlogPosts({ blogs }: any) {
  const selectId = useId();
  const [tags, setTags] = React.useState<any[]>([]);
  const [page, setPage] = React.useState(1);

  // Parse URL parameters to initialize state such as tags and page number
  const parseURLParams = () => {
    const params = new URLSearchParams(window.location.search);

    // Get the tags from the URL
    const tagsParam = params.get("tags");
    const selectedTags = tagsParam ? topics.filter((t) => tagsParam.split(",").includes(t.value)) : [];

    // Get the page number from the URL, default to 1
    const parsedPage = parseInt(params.get("page") || "1", 10);

    setTags(selectedTags);
    setPage(parsedPage);
  };

  // Update the URL parameters without reloading the page
  // This function is called when tags or page changes
  const updateURLParams = (newTags: any[], newPage: number) => {
    const params = new URLSearchParams();
    if (newTags.length > 0) {
      params.set("tags", newTags.map((t) => t.value).join(","));
    }
    if (newPage > 1) {
      params.set("page", String(newPage));
    }
    const newUrl = `${window.location.pathname}?${params.toString()}`;

    // Use native history API to update the URL without re-rendering server component
    window.history.pushState(null, "", newUrl);
  };

  let handleTagChange = (value: any[]) => {
    setTags(value);
    setPage(1);

    // Also update the URL parameters
    updateURLParams(value, 1);
  };

  let handlePageChange = (newPage: number) => {
    setPage(newPage);

    // Also update the URL parameters
    updateURLParams(tags, newPage);
  };

  React.useEffect(() => {
    // Parse the URL parameters on initial load to set the state
    parseURLParams();

    const handlePopState = () => {
      parseURLParams();
    };

    // Handle back/forward navigation by listening to popstate events
    // and update the state accordingly. This ensures that when the user
    // navigates back or forward, the component reflects the correct state based on the URL parameters.
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  let filteredPosts = blogs;

  // If tags are selected - filter the posts using the selected tags
  if (tags.length > 0) {
    filteredPosts = filteredPosts.filter((post) => {
      const postTags = post.metadata.tags ?? [];
      return postTags.some((tag) => tags?.map((t) => t.value).includes(tag));
    });
  }

  const totalFilteredPages = Math.ceil(filteredPosts.length / constants.LIMIT);

  const startIndex = (page - 1) * constants.LIMIT;
  let postForCurrentPage = filteredPosts.slice(startIndex, startIndex + constants.LIMIT);

  return (
    <div>
      <div className="py-4 mb-4">
        <Select<Topic, true>
          aria-label="Filter posts by topic"
          unstyled
          isMulti
          isSearchable={false}
          closeMenuOnSelect={false}
          components={{ Control: SelectControlWithSearchIcon, IndicatorSeparator: null }}
          hideSelectedOptions={false}
          // iirc this was added to silence warning
          // https://stackoverflow.com/questions/61290173/react-select-how-do-i-resolve-warning-prop-id-did-not-match
          instanceId={selectId}
          options={topics}
          value={tags}
          className="w-full max-w-md text-sm text-neutral-900 dark:text-neutral-100"
          classNames={{
            control: ({ isFocused, selectProps }) =>
              `cursor-pointer! rounded-xl border bg-white py-1 pr-2 pointer-coarse:py-2 dark:bg-neutral-900 ${
                selectProps.isSearchable ? "pl-3.5" : "pl-1"
              } ${
                isFocused
                  ? "border-blue-400 ring-3 ring-blue-500/10 dark:border-blue-500"
                  : "border-neutral-300 hover:border-neutral-400 dark:border-neutral-700 dark:hover:border-neutral-500"
              }`,
            valueContainer: () => "mx-2 gap-1.5",
            input: () => "text-base sm:text-sm",
            placeholder: () => "truncate text-neutral-500 dark:text-neutral-400",
            multiValue: () => "rounded-lg bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300",
            multiValueLabel: () => "py-0.5 pr-0.5 pl-2.5 text-[13px]",
            multiValueRemove: ({ isFocused }) =>
              `rounded-r-lg px-1.5 hover:bg-zinc-200 dark:hover:bg-zinc-700 ${
                isFocused ? "bg-zinc-200 dark:bg-zinc-700" : ""
              }`,
            indicatorsContainer: () => "text-neutral-500 dark:text-neutral-400",
            clearIndicator: () => "p-1 hover:text-neutral-900 dark:hover:text-white",
            dropdownIndicator: ({ selectProps }) =>
              `p-1 transition-transform ${selectProps.menuIsOpen ? "rotate-180" : ""}`,
            menu: () =>
              "my-2 rounded-xl border border-neutral-200 bg-white shadow-lg dark:border-neutral-700 dark:bg-neutral-900",
            menuList: () => "p-1.5",
            option: ({ data, isFocused, isSelected, selectProps }) =>
              `cursor-pointer! rounded-lg py-2 pr-3 pointer-coarse:py-3 ${
                data.parent && !selectProps.inputValue ? "pl-9" : "pl-3 font-medium"
              } ${
                isSelected
                  ? "topic-selected [&+.topic-selected]:rounded-t-none has-[+.topic-selected]:rounded-b-none after:float-right after:content-['✓']"
                  : ""
              } ${
                isSelected
                  ? isFocused ? "bg-blue-500/20" : "bg-blue-500/10"
                  : isFocused ? "bg-neutral-100 dark:bg-neutral-800" : ""
              }`,
            noOptionsMessage: () => "p-3 text-neutral-500 dark:text-neutral-400",
          }}
          onChange={(value) => handleTagChange([...value])}
          classNamePrefix="react-select"
          placeholder="Filter posts by topic…"
          noOptionsMessage={() => "No matching topics"}
        />
      </div>
      <div className="flex flex-col gap-4 items-start">
        {postForCurrentPage.map((post: any) => (
          <PostPreview
            post={post}
            key={post.slug}
            onTagClick={(tag) => handleTagChange(topics.filter((t) => t.value === tag))}
          />
        ))}
      </div>
      <Pagination page={page} totalFilteredPages={totalFilteredPages} handlePageChange={handlePageChange} />
    </div>
  );
}

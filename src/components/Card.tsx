import { slugifyStr } from "@utils/slugify";
import Datetime from "./Datetime";
import type { CollectionEntry } from "astro:content";

export interface Props {
  href?: string;
  frontmatter: CollectionEntry<"blog">["data"];
  language?: "ja" | "en" | null;
  secHeading?: boolean;
}

export default function Card({
  href,
  frontmatter,
  language,
  secHeading = true,
}: Props) {
  const { title, pubDatetime, description } = frontmatter;

  const translationKey = href
    ? href
        .replace(/^\/posts\//, "")
        .replace(/\/$/, "")
        .replace(/^(ja|en)-/, "")
    : "";

  const headerProps = {
    style: { viewTransitionName: slugifyStr(title) },
    className: "text-lg font-medium decoration-dashed hover:underline",
  };

  return (
    <li
      className="my-6"
      data-post-card="true"
      data-post-language={language ?? ""}
      data-translation-key={translationKey}
    >
      <a
        href={href}
        className="text-skin-accent inline-block text-lg font-medium decoration-dashed underline-offset-4 focus-visible:no-underline focus-visible:underline-offset-0"
      >
        {secHeading ? (
          <h2 {...headerProps}>{title}</h2>
        ) : (
          <h3 {...headerProps}>{title}</h3>
        )}
      </a>
      <Datetime pubDatetime={pubDatetime} />
      <p>{description}</p>
    </li>
  );
}

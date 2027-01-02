import type { CollectionEntry } from "astro:content";
import postFilter from "./postFilter";
import { getPostLanguage } from "./postTranslations";
import { getPublicPostSlug } from "./slugify";

const getSortedPosts = (posts: CollectionEntry<"blog">[]) => {
  return posts
    .filter(postFilter)
    .map(post => ({
      ...post,
      slug: getPublicPostSlug(post),
      language: getPostLanguage(post),
    }))
    .sort(
      (a, b) =>
        Math.floor(new Date(b.data.pubDatetime).getTime() / 1000) -
        Math.floor(new Date(a.data.pubDatetime).getTime() / 1000)
    );
};

export default getSortedPosts;

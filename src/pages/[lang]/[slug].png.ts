import type { APIRoute } from "astro";
import type { CollectionEntry } from "astro:content";
import { getPublishedBlogPosts } from "@utils/getBlogPosts";
import { generateOgImageForPost } from "@utils/generateOgImages";
import { getPublicPostSlug } from "@utils/slugify";

export async function getStaticPaths() {
  const posts = await getPublishedBlogPosts();

  return posts.map(post => {
    const [lang, slug] = getPublicPostSlug(post).split("/");
    return {
      params: { lang, slug },
      props: post,
    };
  });
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await generateOgImageForPost(props as CollectionEntry<"blog">), {
    headers: { "Content-Type": "image/png" },
  });

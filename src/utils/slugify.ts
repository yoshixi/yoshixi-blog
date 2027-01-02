import kebabcase from "lodash.kebabcase";

export const slugifyStr = (str: string) => kebabcase(str);

export const slugifyAll = (arr: string[]) => arr.map(str => slugifyStr(str));

export const getPublicPostSlug = (post: { id: string }) => {
  const [language, filename] = post.id.split("/");
  if (language && filename) return `${language}-${filename}`;
  return post.id.replace(/\//g, "-");
};

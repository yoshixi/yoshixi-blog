import kebabcase from "lodash.kebabcase";

export const slugifyStr = (str: string) => kebabcase(str);

export const slugifyAll = (arr: string[]) => arr.map(str => slugifyStr(str));

const getPostPathParts = (post: { id: string }) => {
  const [language, filename] = post.id.split("/");
  if ((language === "ja" || language === "en") && filename) {
    return { language, filename };
  }
  return null;
};

export const getPublicPostSlug = (post: { id: string }) => {
  const parts = getPostPathParts(post);
  if (parts) return `${parts.language}/${parts.filename}`;
  return post.id;
};

export const getLegacyPublicPostSlug = (post: { id: string }) => {
  const parts = getPostPathParts(post);
  if (parts) return `${parts.language}-${parts.filename}`;
  return post.id.replace(/\//g, "-");
};

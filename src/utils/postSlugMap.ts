export const EXISTING_POST_SLUG_MAP: Record<string, string> = {
  "2019": "20191231-2019",
  "2020-2021": "20210102-2020-2021",
  "go-x-graphql": "20210731-go-x-graphql",
  小さい会社で社長のそばで働くということ:
    "20210810-小さい会社で社長のそばで働くということ",
  "2021-to-2022": "20211230-2021-to-2022",
  考えることは書くこと: "20220102-考えることは書くこと",
  "compute-engine-disk": "20220129-compute-engine-disk",
  ux: "20220228-ux",
  "ruby-go-typescript": "20220310-ruby-go-typescript",
  "蛙-大海を知り-お泳ぎつづける": "20220825-蛙-大海を知り-お泳ぎつづける",
  "reflections-on-2022": "20221231-reflections-on-2022",
  "get-one-done-a-day": "20230610-get-one-done-a-day",
  "2023-to-2024": "20231229-2023-to-2024",
  "2024-to-2025": "20250104-2024-to-2025",
  "20250628-how-to-ssh-into-mac-from-iphone":
    "20250628-how-to-ssh-into-mac-from-iphone",
  "20250629-ubuntu-gmktech": "20250629-ubuntu-gmktech",
  "2025-to-2026": "20251231-2025-to-2026",
  "20260921-platform-business-failure-structure":
    "20260921-platform-business-failure-structure",
  "2026-to-2027": "20270101-2026-to-2027",
};

export const POST_REDIRECTS = Object.fromEntries(
  Object.entries(EXISTING_POST_SLUG_MAP).flatMap(([oldSlug, newSlug]) => {
    const redirects: [string, string][] = [
      [`/posts/ja-${oldSlug}`, `/ja/${newSlug}/`],
      [`/posts/en-${oldSlug}`, `/en/${newSlug}/`],
    ];

    if (oldSlug !== newSlug) {
      redirects.push(
        [`/posts/ja-${newSlug}`, `/ja/${newSlug}/`],
        [`/posts/en-${newSlug}`, `/en/${newSlug}/`]
      );
    }

    return redirects;
  })
);

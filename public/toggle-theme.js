(() => {
  const storageKey = "theme";

  const getPreferredTheme = () => {
    const stored = localStorage.getItem(storageKey);
    if (stored === "light" || stored === "dark") return stored;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  let themeValue = getPreferredTheme();

  const reflectPreference = () => {
    document.documentElement.setAttribute("data-theme", themeValue);
    document.querySelector("#theme-btn")?.setAttribute("aria-label", themeValue);

    if (!document.body) return;

    const bgColor = window.getComputedStyle(document.body).backgroundColor;
    document
      .querySelector("meta[name='theme-color']")
      ?.setAttribute("content", bgColor);
  };

  const setPreference = () => {
    localStorage.setItem(storageKey, themeValue);
    reflectPreference();
  };

  reflectPreference();

  // Delegate from document so the handler still works after view transitions
  // replace the header button. An async script can also miss window.onload.
  document.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("#theme-btn")) return;
    themeValue = themeValue === "light" ? "dark" : "light";
    setPreference();
  });

  document.addEventListener("astro:after-swap", reflectPreference);

  document.addEventListener("astro:before-swap", event => {
    const color = document
      .querySelector("meta[name='theme-color']")
      ?.getAttribute("content");
    if (!color) return;
    event.newDocument
      ?.querySelector("meta[name='theme-color']")
      ?.setAttribute("content", color);
  });

  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", ({ matches }) => {
      themeValue = matches ? "dark" : "light";
      setPreference();
    });
})();

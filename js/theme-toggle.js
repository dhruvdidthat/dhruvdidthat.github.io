(() => {
  const root = document.documentElement;
  const toggle = document.querySelector("#theme-toggle");
  if (!toggle) return;

  const storageKey = "portfolio-theme";
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.dataset.theme = isDark ? "dark" : "light";
    toggle.setAttribute("aria-pressed", String(isDark));
    themeColor?.setAttribute("content", isDark ? "#111a14" : "#f3f6ef");
  }

  function syncTheme() {
    let theme = root.dataset.theme;
    try {
      theme = localStorage.getItem(storageKey);
    } catch {
      // Keep the current page's theme when storage is unavailable.
    }
    applyTheme(theme);
  }

  toggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch {
      // The switch still works on this page.
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) syncTheme();
  });

  // A page restored by Back or Forward may still have an older theme in its DOM.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) syncTheme();
  });

  syncTheme();
})();

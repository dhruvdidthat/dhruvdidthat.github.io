(() => {
  const root = document.documentElement;
  const toggle = document.querySelector("#theme-toggle");

  if (!toggle) return;

  const icon = toggle.querySelector("[data-theme-icon]");
  const label = toggle.querySelector("[data-theme-label]");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    const isDark = theme === "dark";
    root.dataset.theme = isDark ? "dark" : "light";
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    icon.textContent = isDark ? "☀" : "☾";
    label.textContent = isDark ? "Light mode" : "Dark mode";

    if (themeColor) {
      themeColor.setAttribute("content", isDark ? "#111a14" : "#f3f6ef");
    }
  };

  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

  toggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      /* The toggle still works for the current page if storage is unavailable. */
    }
  });
})();

// Alterna entre modo claro y oscuro cambiando color-scheme en <html>
// para aprovechar los tokens CSS definidos con light-dark().
(function () {
  const STORAGE_KEY = "loneroll-theme";
  const root = document.documentElement;

  const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute(
        "aria-label",
        isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      );
    });
  };

  const savedTheme = localStorage.getItem(STORAGE_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const current = root.dataset.theme || getSystemTheme();
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      const isDark = current === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute(
        "aria-label",
        isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"
      );

      btn.addEventListener("click", () => {
        const active = root.dataset.theme || getSystemTheme();
        const next = active === "dark" ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
      });
    });

    document.querySelectorAll("[data-dialog-open]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const dialog = document.getElementById(trigger.dataset.dialogOpen);
        if (dialog && typeof dialog.showModal === "function") {
          dialog.showModal();
        }
      });
    });
  });
})();

(() => {
  const key = "changmin-color-theme";
  const root = document.documentElement;
  const choices = new Set(["light", "dark", "system"]);
  let theme = "system";

  try {
    const saved = localStorage.getItem(key);
    if (choices.has(saved)) theme = saved;
  } catch {}

  if (theme !== "system") root.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", () => {
    const picker = document.querySelector(".theme-picker");
    if (!picker) return;

    picker.value = theme;
    picker.hidden = false;
    picker.addEventListener("change", () => {
      theme = picker.value;
      if (theme === "system") delete root.dataset.theme;
      else root.dataset.theme = theme;

      try {
        localStorage.setItem(key, theme);
      } catch {}
    });
  });
})();

const toggle = document.getElementById("scheme-toggle");

if (toggle) {
  const root = document.documentElement;
  const saved = localStorage.getItem("scheme");
  const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;

  function applyScheme(dark) {
    root.classList.toggle("dark", dark);
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.innerHTML = (dark ? feather.icons.sun : feather.icons.moon).toSvg({
      "aria-hidden": "true"
    });
  }

  applyScheme(saved ? saved === "dark" : prefersDark);
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const dark = !root.classList.contains("dark");
    applyScheme(dark);
    localStorage.setItem("scheme", dark ? "dark" : "light");
  });
}

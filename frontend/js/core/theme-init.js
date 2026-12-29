// Apply the saved DebugAI theme before first paint.
(() => {
  let theme = null;

  try {
    theme = localStorage.getItem("theme");
  } catch {
    // Fall back to the device preference when storage is unavailable.
  }

  if (theme !== "dark" && theme !== "light") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  document.documentElement.setAttribute("data-theme", theme);

  // Set Chrome's supported page/browser UI color.
  const color = theme === "dark" ? "#17231d" : "#f6f8f3";
  let meta = document.querySelector('meta[name="theme-color"]');

  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }

  meta.setAttribute("content", color);
})();


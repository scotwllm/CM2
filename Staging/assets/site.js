(() => {
  const FLAG = "__includes_wired__";
  if (window[FLAG]) return;
  window[FLAG] = true;

  function loadIncludes(root = document) {
    const els = [...root.querySelectorAll("[data-include]")];

    if (els.length === 0) {
      window.__includesLoaded = true;
      document.dispatchEvent(new Event("includes:loaded"));
      return Promise.resolve();
    }

    return Promise.all(
      els.map((el) => {
        const file = el.getAttribute("data-include");
        return fetch(file)
          .then((res) => res.text())
          .then((html) => {
            el.outerHTML = html;
          })
          .catch((err) => {
            console.error("Include failed:", err);
          });
      })
    ).then(() => {
      window.__includesLoaded = true;
      document.dispatchEvent(new Event("includes:loaded"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => loadIncludes());
  } else {
    loadIncludes();
  }
})();

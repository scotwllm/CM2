(function () {
  // Guard: if rules aren’t loaded, do nothing
  const RULES = (typeof window !== "undefined" && window.TRANSLATION_RULES) || [];
  if (!Array.isArray(RULES)) return;

  // Helpers
  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // Build regex list once
  const BUILT_RULES = RULES.map(r => {
    if (r.regex instanceof RegExp) return { re: r.regex, replacement: r.replacement };
    if (r.word) {
      return {
        re: new RegExp(`\\b${escapeRegExp(r.word)}\\b`, "gi"),
        replacement: r.replacement
      };
    }
    return null;
  }).filter(Boolean);

  function walkTextNodes(root, cb) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return /\S/.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    let n;
    while ((n = walker.nextNode())) cb(n);
  }

  function applyTranslator(rootSelector = "p.translate") {
    const paras = document.querySelectorAll(rootSelector);

    const nodesForEl = new WeakMap(); // el -> Text[]
    const originals   = new WeakMap(); // Text -> string
    const translateds = new WeakMap(); // Text -> string

    paras.forEach(el => {
      const touched = [];
      walkTextNodes(el, (textNode) => {
        const orig = textNode.nodeValue;
        let out = orig;
        for (const { re, replacement } of BUILT_RULES) {
          out = out.replace(re, replacement);
        }
        if (out !== orig) {
          originals.set(textNode, orig);
          translateds.set(textNode, out);
          textNode.nodeValue = out; // show translated by default
          touched.push(textNode);
        }
      });
      nodesForEl.set(el, touched);

      // Hover handlers: original on enter, translated on leave
      el.addEventListener("mouseenter", () => {
        (nodesForEl.get(el) || []).forEach(n => {
          const orig = originals.get(n);
          if (orig != null) n.nodeValue = orig;
        });
      });

      el.addEventListener("mouseleave", () => {
        (nodesForEl.get(el) || []).forEach(n => {
          const out = translateds.get(n);
          if (out != null) n.nodeValue = out;
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => applyTranslator());
})();

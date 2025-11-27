// translate.js — Ja Ja dialect translator for Mrs. Dr. Colorman

const jaJaMap = {
  "sweetie": "dahling",
  "the": "ze",
  "is": "ees",
  "one": "vun",
  "that": "zat",
  "works": "vorks"
};

function translateToJaJa(text) {
  return text.replace(/\b\w+\b/g, word => {
    const lower = word.toLowerCase();
    const translated = jaJaMap[lower];
    // Preserve capitalization
    if (translated) {
      return word[0] === word[0].toUpperCase()
        ? translated[0].toUpperCase() + translated.slice(1)
        : translated;
    }
    return word;
  });
}

// Optional: apply to all elements with class "mrs-dr-colorman"
function applyJaJaTranslation() {
  document.querySelectorAll('.mrs-dr-colorman').forEach(el => {
    el.textContent = translateToJaJa(el.textContent);
  });
}

// Run on page load
document.addEventListener('DOMContentLoaded', applyJaJaTranslation);
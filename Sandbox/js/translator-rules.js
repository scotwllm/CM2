// js/translator-rules.js
window.TRANSLATION_RULES = [
  // Whole-word swaps
  { word: "the",       replacement: "ze"      },
  { word: "this",      replacement: "zees"    },
  { word: "is",        replacement: "ees"     },
  { word: "it",        replacement: "eet"     },
  { word: "screens",   replacement: "skdeen"  },
  { word: "stacks",    replacement: "stack"   },
  { word: "grid",      replacement: "gdid"    },
  { word: "without",   replacement: "veesout" },
  { word: "breakage",  replacement: "bdeakage" },

  // Rolled r: keep the rest of the word; preserve capitalization of the first letter.
  // Examples:
  //   rights -> rrrights
  //   reserved -> rrreserved
  //   Rabbit -> RRRabbit
  {
    regex: /\b(r)(\w*)/g,
    replacement: (match, r, tail) => (r === r.toUpperCase() ? "RRR" : "rrr") + tail
  }
];

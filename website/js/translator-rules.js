// js/translator-rules.js
window.TRANSLATION_RULES = [
  // Whole-word swaps
  { word: "the",       replacement: "ze"      },
  { word: "they",     replacement: "zay"},
  { word: "this",      replacement: "zees"    },
  { word: "that", replacement: "zat"},
  {word: "than", replacement: "zan"},
  { word: "is",        replacement: "ees"     },
  { word: "it",        replacement: "eet"     },
  { word: "screens",   replacement: "skdeen"  },
  { word: "stacks",    replacement: "stack"   },
  { word: "grid",      replacement: "gdid"    },
  { word: "without",   replacement: "veesout" },
  { word: "breakage",  replacement: "bdeakage" },
  { word: "with", replacement: "vees"},
  { word: "was", replacement: "vas"},
  { word: "procreation", replacement: "pdocdeation"},
  { word: "excretion", replacement: "excdetion"},
  { word: "truth", replacement: "tdoos"},
  { word: "we", replacement: "ve"},
  { word: "when", replacement: "ven"},
  { word: "sweetie", replacement: "Dahling"},
  { word: "you", replacement: "ju"},
  { word: "thing", replacement: "seeng"},
  { word: "Greeks", replacement: "Gdeeks"},
  { word: "we", replacement: "ve"},
  { word: "wear", replacement: "vear"},
  {word: "work", replacement: "work"},
  {word: "someone", replacement: "somevon"},
  {word: "what", replacement: "vat"},
  {word: "want", replacement: "vant"},
  {word: "was", replacement: "vas"},
  {word: "work", replacement: "vork"},
  {word: "his", replacement: "hees"},
  {word: "six", replacement: "seex"},
  {word: "why", replacement: "vy"},
  {word: "pride", replacement: "pdide"},
  {word: "his", replacement: "hees"},
  {word: "appreciation", replacement: "appdeciation"},
  {word: "bit", replacement: "beet"},
  {word: "mischief", replacement: "meeschief"},
  {word: "friends", replacement: "fdiends"},
  {word: "there", replacement: "zare"},
    {word: "their", replacement: "zare"},
    {word: "gives", replacement: "geev"},
    {word: "heavyweight", replacement: "heavyvate"},
    {word: "while", replacement: "vile"},
    {word: "them", replacement: "zem"},
    {word: "very", replacement: "veddy"},
    {word: "water", replacement: "vater"},
    {word: "shirt", replacement: "shirdt"},
    {word: "fish", replacement: "feesh"},
    {word: "think", replacement: "seenk"},
    {word: "worked", replacement: "vorked"},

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

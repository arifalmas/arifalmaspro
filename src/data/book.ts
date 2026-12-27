export const BOOK = {
  title: "The Making of You",
  tagline: "Your story is half written. You are holding the pen.",
  price: 10, // BDT. The server always charges this value.
  pages: 105,
  path: "/book",
  description:
    "A field guide for ages 18 to 25 on finding your strengths, building real skills and creating your own opportunities. PDF ebook by Arif Almas.",
  inside: [
    "24 short chapters in 5 parts",
    "Stories with invented characters, not lectures",
    "Numbered research sources you can check",
    "A “Your turn” task to act on",
    "24 riddles that unlock one hidden message",
    "90-day growth plan and checklists",
  ],
} as const;

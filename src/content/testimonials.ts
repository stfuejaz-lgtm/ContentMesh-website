export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Content Mesh produced a brand documentary we could never have filmed in real life. It became the centerpiece of our biggest campaign ever and drove over a million views.",
    author: "Dana Whitfield",
    role: "VP Marketing",
    company: "Northwind Outfitters",
    rating: 5,
  },
  {
    quote:
      "We tested more ad creative in one week than we usually do in a quarter. The AI commercials beat our live-action benchmark on ROAS — it wasn't close.",
    author: "Priya Anand",
    role: "Head of Growth",
    company: "Lumen Skincare",
    rating: 5,
  },
  {
    quote:
      "They turned YouTube into a real demand channel for us in five months, completely faceless. Nine demo requests a week now come straight from the content.",
    author: "Marcus Lee",
    role: "Co-founder",
    company: "FounderOS",
    rating: 5,
  },
  {
    quote:
      "Our explainer finally makes the product click for new users. Landing-page conversion jumped 62% after we swapped it in.",
    author: "Sofia Marquez",
    role: "Product Marketing Lead",
    company: "Pulse",
    rating: 5,
  },
  {
    quote:
      "The speed is unreal. Concept to launch-ready ad set in under a week, and the quality looks like a six-figure shoot.",
    author: "Eli Brandt",
    role: "Performance Marketing Director",
    company: "Vantage",
    rating: 5,
  },
  {
    quote:
      "We went from posting twice a week to daily across every platform. Our social following nearly tripled in a quarter.",
    author: "Hana Okafor",
    role: "Social Media Manager",
    company: "Vantage",
    rating: 5,
  },
];

export const trustedBy = [
  "Northwind",
  "Lumen",
  "FounderOS",
  "Pulse",
  "Vantage",
  "Harvest",
  "Atlas Labs",
  "Brightwave",
];

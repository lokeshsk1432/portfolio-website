export type Testimonial = {
  id: number;
  quote: string;
  clientName: string;
  portrait: string;
  mask: string;
  portraitPosition: string;
};

const assetPath = "/assets";

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    clientName: "Client Name",
    portrait: `${assetPath}/c61ff.png`,
    mask: `${assetPath}/d2e9c.svg`,
    portraitPosition: "50% 8%",
  },
  {
    id: 2,
    quote:
      "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    clientName: "Client Name",
    portrait: `${assetPath}/2c51b.png`,
    mask: `${assetPath}/d2e9c.svg`,
    portraitPosition: "50% 6%",
  },
  {
    id: 3,
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    clientName: "Client Name",
    portrait: `${assetPath}/ccf41.png`,
    mask: `${assetPath}/d2e9c.svg`,
    portraitPosition: "50% 24%",
  },
  {
    id: 4,
    quote:
      "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    clientName: "Client Name",
    portrait: `${assetPath}/fa81b.png`,
    mask: `${assetPath}/b4f4f.png`,
    portraitPosition: "50% 50%",
  },
];

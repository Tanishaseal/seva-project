import welcome from "./photos/welcome.webp";
import queue from "./photos/queue.webp";
import audience from "./photos/audience.webp";
import children from "./photos/children.webp";
import supplies from "./photos/supplies.webp";
import distribution from "./photos/distribution.webp";
import meal from "./photos/meal.webp";
import gathering from "./photos/gathering.webp";
import agriculture from "./photos/agriculture.webp";
import eyes from "./photos/eyes.webp";
import ecg from "./photos/ecg.webp";
import path from "./photos/path.webp";

// Import new files from ./photos and add one entry per photo in display order.
// The filters and layout are derived from this list. Alt text is for screen readers.
export const photos = [
  { image: welcome, category: "Community", alt: "Children welcoming visitors along a village path" },
  { image: audience, category: "Community", alt: "Children and families seated together at an outdoor gathering" },
  { image: meal, category: "Community", alt: "Volunteers distributing plates before a community meal" },
  { image: path, category: "Community", alt: "Visitors walking between a village pond and farmland" },
  { image: children, category: "Relief", alt: "Children holding bags of food and supplies" },
  { image: distribution, category: "Relief", alt: "Villagers collecting food parcels beside the fields" },
  { image: supplies, category: "Relief", alt: "A volunteer preparing bags of vegetables and dry goods" },
  { image: queue, category: "Relief", position: "50% 6%", alt: "A volunteer handing groceries to families under the trees" },
  { image: gathering, category: "Farming", alt: "Participants at Seva’s integrated farming programme" },
  { image: agriculture, category: "Farming", alt: "Bengali sign for Seva’s agricultural development project" },
  { image: eyes, category: "Healthcare", alt: "A clinician examining a woman’s eyes" },
  { image: ecg, category: "Healthcare", position: "50% 38%", alt: "A patient receiving an ECG at a health camp" },
];

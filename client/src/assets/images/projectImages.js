// Remote Unsplash image references. URLs request only the chosen width and quality.
export const projectImages = {
  "Premier Realty Group": {
    id: "photo-1769016760743-eb89fdfdd32e",
    alt: "Modern white house with dark siding and large windows",
    credit: "https://unsplash.com/photos/modern-white-house-with-dark-vertical-siding-Vaf7VbqqxB0",
  },
  "Austin Family Dental": {
    id: "photo-1704455306251-b4634215d98f",
    alt: "Bright, modern dental clinic interior",
    credit: "https://unsplash.com/photos/a-dental-room-with-a-desk-and-chairs-Fdku_oMrDvk",
  },
  "Peak HVAC Services": {
    id: "photo-1792799881226-e841c0f9c125",
    alt: "Technician servicing an outdoor air conditioning unit",
    credit: "https://unsplash.com/photos/technician-servicing-outdoor-air-conditioning-unit-8RbiLgfqoqQ",
  },
  "Meridian Law Group": {
    id: "photo-1593115057322-e94b77572f20",
    alt: "Judge's gavel on a desk, representing legal services",
    credit: "https://unsplash.com/photos/brown-wooden-tool-on-white-surface-veNb0DDegzE",
  },
  "Pacific Rim Restaurant": {
    id: "photo-1468912637438-582f3f543cba",
    alt: "Contemporary restaurant interior with tables and warm lighting",
    credit: "https://unsplash.com/photos/restaurant-interior-KZ2viQbBE8c",
  },
  "FitLife Gym Chain": {
    id: "photo-1534258936925-c58bed479fcb",
    alt: "People training together in a modern gym",
    credit: "https://unsplash.com/photos/two-person-inside-gym-exercising-buWcS7G1_28",
  },
};

export function projectImageUrl(id, width) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=75`;
}

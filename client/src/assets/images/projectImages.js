// Locally hosted project imagery with its original Unsplash credit.
export const projectImages = {
  "Premier Realty Group": {
    file: "premier-realty-group",
    alt: "Modern white house with dark siding and large windows",
    credit: "https://unsplash.com/photos/modern-white-house-with-dark-vertical-siding-Vaf7VbqqxB0",
  },
  "Austin Family Dental": {
    file: "austin-family-dental",
    alt: "Bright, modern dental clinic interior",
    credit: "https://unsplash.com/photos/a-dental-room-with-a-desk-and-chairs-Fdku_oMrDvk",
  },
  "Peak HVAC Services": {
    file: "peak-hvac-services",
    alt: "Technician servicing an outdoor air conditioning unit",
    credit: "https://unsplash.com/photos/technician-servicing-outdoor-air-conditioning-unit-8RbiLgfqoqQ",
  },
  "Meridian Law Group": {
    file: "meridian-law-group",
    alt: "Judge's gavel on a desk, representing legal services",
    credit: "https://unsplash.com/photos/brown-wooden-tool-on-white-surface-veNb0DDegzE",
  },
  "Pacific Rim Restaurant": {
    file: "pacific-rim-restaurant",
    alt: "Contemporary restaurant interior with tables and warm lighting",
    credit: "https://unsplash.com/photos/restaurant-interior-KZ2viQbBE8c",
  },
  "FitLife Gym Chain": {
    file: "fitlife-gym-chain",
    alt: "People training together in a modern gym",
    credit: "https://unsplash.com/photos/two-person-inside-gym-exercising-buWcS7G1_28",
  },
};

export function projectImageUrl(file, width) {
  return `/images/projects/${file}-${width}.webp`;
}

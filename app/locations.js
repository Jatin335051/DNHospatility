// Our outlets. Only the Sector 4 street address is known so far; add `address` to others when available.
// lat/lng place the map pin; the non-Sector-4 ones are approximate (area centre) until exact addresses are known.
export const locations = [
  { name: "Sector 4, Gurgaon", slug: "sector-4", lat: 28.47468, lng: 77.01002, address: "Booth no 157, HUDA Market, Sector 4, Gurgaon, 122001" },
  { name: "DLF Phase 3, Gurgaon", slug: "dlf-phase-3", lat: 28.49136, lng: 77.09464 },
  { name: "Cyber Park, Gurgaon", slug: "cyber-park", lat: 28.3864, lng: 77.0598 },
  { name: "Sector 67, Gurgaon", slug: "sector-67", lat: 28.3864, lng: 77.0598 },
  { name: "Sohna, Gurgaon", slug: "sohna", lat: 28.32416, lng: 77.08486 },
  { name: "Sector 90, Gurgaon", slug: "sector-90", lat: 28.407, lng: 76.9366 },
  { name: "Sector 7, Gurgaon", slug: "sector-7", lat: 28.46626, lng: 77.01427 },
];

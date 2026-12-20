"use client";

// Interactive map (OpenStreetMap). Unlike Google's embed it sizes itself to its box at any screen width,
// so it always fills the card. "Get directions" buttons still open Google Maps.
export default function MapEmbed({ title, lat, lng, zoom = 15, className = "" }) {
  const span = 0.012 * Math.pow(2, 15 - zoom); // degrees shown around the pin
  const bbox = [lng - span * 1.6, lat - span, lng + span * 1.6, lat + span].map((n) => n.toFixed(5)).join("%2C");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
  return (
    <div className={`relative bg-[#e8e4dc] ${className}`}>
      <iframe key={src} title={title} src={src} className="absolute inset-0 block size-full border-0" />
    </div>
  );
}

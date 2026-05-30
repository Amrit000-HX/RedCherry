// Reusable SVG noise texture overlay — Season 04 brutalist aesthetic
const Noise = () => (
  <svg className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.08] mix-blend-multiply">
    <filter id="noise-filter">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
    </filter>
    <rect width="100%" height="100%" filter="url(#noise-filter)" />
  </svg>
);

export default Noise;

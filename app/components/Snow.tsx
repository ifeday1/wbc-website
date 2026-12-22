// Gentle snowfall for dark hero surfaces. Hidden outside the Christmas season (see globals.css).
// Values are derived from the index so server and client render the same flakes.
const flakes = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37 + 5) % 100}%`,
  size: 3 + (i % 4) * 1.5,
  opacity: 0.35 + (i % 5) * 0.12,
  duration: `${11 + ((i * 7) % 10)}s`,
  delay: `-${(i * 13) % 21}s`,
}));

const Snow = () => (
  <div className="snow" aria-hidden="true">
    {flakes.map((flake, i) => (
      <span key={i} style={{ left: flake.left, animationDuration: flake.duration, animationDelay: flake.delay }}>
        <i style={{ width: flake.size, height: flake.size, opacity: flake.opacity }} />
      </span>
    ))}
  </div>
);

export default Snow;

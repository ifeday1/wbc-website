import Image from 'next/image';

// Logo intro shown on every full page load, then it lifts away. CSS only (see globals.css), so it
// always clears even if JS fails, and it doesn't replay when moving between pages.
const LogoLoader = () => (
  <div className="logo-loader" aria-hidden="true">
    <div className="logo-loader-mark">
      <svg viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="48" pathLength={1} />
      </svg>
      <Image src="/logo.webp" alt="" width={128} height={128} priority />
    </div>
  </div>
);

export default LogoLoader;

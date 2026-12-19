/** Corak kawung batik yang lembut di bahagian atas halaman. */
export function Batik({ tinggi = 230 }: { tinggi?: number }) {
  return (
    <svg className="batik" aria-hidden="true" width="100%" height={tinggi}>
      <defs>
        <pattern id="kawung" width="44" height="44" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#2F5D3A" strokeWidth="1.2" opacity="0.13">
            <ellipse cx="22" cy="11" rx="6" ry="10" />
            <ellipse cx="22" cy="33" rx="6" ry="10" />
            <ellipse cx="11" cy="22" rx="10" ry="6" />
            <ellipse cx="33" cy="22" rx="10" ry="6" />
            <circle cx="22" cy="22" r="2" fill="#2F5D3A" />
          </g>
        </pattern>
        <linearGradient id="pudar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="topeng">
          <rect width="100%" height="100%" fill="url(#pudar)" />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="url(#kawung)" mask="url(#topeng)" />
    </svg>
  );
}

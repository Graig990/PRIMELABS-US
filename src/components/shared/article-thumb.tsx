const PALETTES: Record<string, { bg: string; accent: string }> = {
  "article-hplc": { bg: "#eff6ff", accent: "#2563eb" },
  "article-cold-chain": { bg: "#ecfdf5", accent: "#059669" },
  "article-coa": { bg: "#fef3c7", accent: "#d97706" },
  "article-storage": { bg: "#f5f3ff", accent: "#7c3aed" },
};

export function ArticleThumb({ variant, className }: { variant: string; className?: string }) {
  const palette = PALETTES[variant] ?? PALETTES["article-hplc"];

  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-hidden="true">
      <rect width="400" height="300" fill={palette.bg} />
      <g opacity="0.5">
        <circle cx="60" cy="240" r="120" fill={palette.accent} opacity="0.08" />
        <circle cx="360" cy="40" r="90" fill={palette.accent} opacity="0.1" />
      </g>
      {/* abstract chart */}
      <g transform="translate(60,60)">
        <rect width="280" height="180" rx="10" fill="#ffffff" opacity="0.8" />
        <polyline
          points="20,140 70,100 110,120 150,60 190,90 230,40 260,70"
          fill="none"
          stroke={palette.accent}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[20, 70, 110, 150, 190, 230, 260].map((x, i) => (
          <circle key={x} cx={x} cy={[140, 100, 120, 60, 90, 40, 70][i]} r="4" fill={palette.accent} />
        ))}
        <line x1="20" y1="160" x2="260" y2="160" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="20" y1="20" x2="20" y2="160" stroke="#cbd5e1" strokeWidth="2" />
      </g>
    </svg>
  );
}

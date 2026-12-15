interface GeoossLogoProps {
  className?: string;
}

export function GeoossLogo({ className = '' }: GeoossLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill="#059669" />
        <path
          d="M21.5 11.4A7.5 7.5 0 1 0 23.2 16.5H16.5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22.8" cy="21.5" r="2.1" fill="#D1FAE5" />
      </svg>
      <span
        className="text-[1.2rem] font-bold tracking-[-0.025em] text-[#166534]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Geo<span className="text-[#059669]">oss</span>
      </span>
    </span>
  );
}

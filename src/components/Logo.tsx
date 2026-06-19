interface LogoProps {
  className?: string;
}

export default function Logo({ className = "h-11 w-11" }: LogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      role="img"
      aria-label="BLT Yapı & Emlak logosu"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="4" y="4" width="56" height="56" rx="12" className="fill-gold/10" />
      <rect x="4" y="4" width="56" height="56" rx="12" className="stroke-gold/30" strokeWidth="1" />

      <path
        d="M15 31 L32 16 L49 31"
        className="stroke-gold"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 29 V44 H44 V29"
        className="stroke-gold"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <text
        x="32"
        y="39"
        textAnchor="middle"
        className="fill-gold text-[11px] font-bold"
        style={{ fontFamily: "system-ui, sans-serif" }}
      >
        BLT
      </text>
    </svg>
  );
}

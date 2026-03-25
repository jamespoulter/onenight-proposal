interface CruxLogoProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function CruxLogo({ size = 200, strokeWidth = 2, className }: CruxLogoProps) {
  // Scale font size proportionally
  const fontSize = size * 0.21;
  const letterSpacing = size * 0.04;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      aria-label="CRUX"
    >
      <circle
        cx="100"
        cy="100"
        r="90"
        fill="none"
        stroke="#B8960C"
        strokeWidth={strokeWidth}
      />
      <text
        x="100"
        y="112"
        textAnchor="middle"
        fontFamily="var(--font-sans)"
        fontWeight={300}
        fontSize={fontSize}
        letterSpacing={letterSpacing}
        fill="#FAFAFA"
      >
        CRUX
      </text>
    </svg>
  );
}

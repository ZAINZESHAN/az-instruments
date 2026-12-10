type CertificationBadgeProps = {
  id: string;
  mark: string;
  detail?: string;
  caption: string;
  year?: string;
  label: string;
};

export function CertificationBadge({
  id,
  mark,
  detail,
  caption,
  year,
  label,
}: CertificationBadgeProps) {
  const yearLeft = year?.slice(0, 2);
  const yearRight = year?.slice(2);

  return (
    <svg
      viewBox="0 0 220 196"
      role="img"
      aria-label={label}
      className="h-auto w-full max-w-[9.75rem]"
    >
      <defs>
        <filter id={`${id}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#172B4D" floodOpacity="0.08" />
        </filter>
      </defs>
      {yearLeft && yearRight ? (
        <g>
          <path d="M2 64h62v20H2l-2-10z" fill="#1769FF" />
          <path d="M156 64h62l2 10-2 10h-62z" fill="#1769FF" />
          <text
            x="28"
            y="78"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="600"
            fontFamily="inherit"
          >
            {yearLeft}
          </text>
          <text
            x="192"
            y="78"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="600"
            fontFamily="inherit"
          >
            {yearRight}
          </text>
        </g>
      ) : null}
      <g filter={`url(#${id}-shadow)`}>
        <circle cx="110" cy="73" r="52" fill="#C5DEFF" />
        <circle cx="110" cy="73" r="42" fill="#FFFFFF" />
        <circle cx="110" cy="73" r="42" fill="none" stroke="#1769FF" strokeWidth="1.75" />
      </g>
      <text
        x="110"
        y="80"
        textAnchor="middle"
        fill="#172B4D"
        fontSize={mark.length > 2 ? 20 : 24}
        fontWeight="700"
        fontFamily="inherit"
        letterSpacing="0.06em"
      >
        {mark}
      </text>
      {detail ? (
        <text
          x="110"
          y="154"
          textAnchor="middle"
          fill="#172B4D"
          fontSize="22"
          fontWeight="700"
          fontFamily="inherit"
          letterSpacing="0.04em"
        >
          {detail}
        </text>
      ) : null}
      <text
        x="110"
        y={detail ? 178 : 158}
        textAnchor="middle"
        fill="#5C6D86"
        fontSize="12"
        fontWeight="600"
        fontFamily="inherit"
        letterSpacing="0.14em"
      >
        {caption}
      </text>
    </svg>
  );
}

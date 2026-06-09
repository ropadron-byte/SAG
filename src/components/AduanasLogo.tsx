interface AduanasLogoProps {
  variant?: 'full' | 'compact' | 'icon';
  dark?: boolean;
  className?: string;
}

export function OEADotsIcon({ size = 40, className = '' }: { size?: number; className?: string }) {
  const navy = '#013171';
  const red = '#C22A22';
  // Dot pattern replicating the OEA logo's arrow/movement motif
  const navyDots = [
    [0, 18], [0, 24], [0, 30],
    [6, 12], [6, 18], [6, 24], [6, 30],
    [12, 6], [12, 12], [12, 18], [12, 24],
    [18, 0], [18, 6], [18, 12],
    [24, 0], [24, 6],
  ];
  const redDots = [
    [18, 18], [18, 24],
    [24, 12], [24, 18], [24, 24],
    [30, 6], [30, 12], [30, 18],
    [36, 0], [36, 6], [36, 12],
  ];

  const scale = size / 42;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 42 42"
      fill="none"
      className={className}
    >
      {navyDots.map(([cx, cy], i) => (
        <circle key={`n${i}`} cx={cx + 3} cy={cy + 3} r={2.5 * scale / scale} fill={navy} />
      ))}
      {redDots.map(([cx, cy], i) => (
        <circle key={`r${i}`} cx={cx + 3} cy={cy + 3} r={2.5 * scale / scale} fill={red} />
      ))}
    </svg>
  );
}

export function AduanasChileLogo({ dark = false, className = '' }: { dark?: boolean; className?: string }) {
  const textColor = dark ? '#ffffff' : '#013171';

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {/* Shield icon representing Aduanas badge */}
      <svg width="36" height="38" viewBox="0 0 36 38" fill="none">
        {/* Shield body */}
        <path
          d="M18 2L3 8v12c0 9 7 16 15 18 8-2 15-9 15-18V8L18 2z"
          fill="#013171"
          stroke="#C22A22"
          strokeWidth="1.5"
        />
        {/* Star in shield */}
        <path
          d="M18 10l1.8 5.5h5.7l-4.6 3.4 1.8 5.5L18 21l-4.7 3.4 1.8-5.5-4.6-3.4h5.7z"
          fill="white"
        />
      </svg>
      <div>
        <div className="flex items-center gap-0.5">
          <span style={{ color: textColor, fontWeight: 800, fontSize: '14px', lineHeight: 1, letterSpacing: '-0.3px' }}>
            ADUANAS
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span style={{ color: '#C22A22', fontWeight: 700, fontSize: '9px', letterSpacing: '1px' }}>
            CHILE
          </span>
          <span style={{ color: dark ? '#ffffff80' : '#01317180', fontWeight: 400, fontSize: '9px', letterSpacing: '0.5px' }}>
            CUSTOMS
          </span>
        </div>
      </div>
    </div>
  );
}

export default function OEALogo({ variant = 'full', dark = false, className = '' }: AduanasLogoProps) {
  const navy = dark ? '#ffffff' : '#013171';
  const red = '#C22A22';
  const subText = dark ? '#ffffffcc' : '#013171cc';

  // The dot pattern from the OEA logo
  const navyDots: [number, number, number][] = [
    [2, 22, 2.2], [2, 28, 2.2], [2, 34, 2.2],
    [8, 16, 2.2], [8, 22, 2.2], [8, 28, 2.2], [8, 34, 2.2],
    [14, 10, 2.4], [14, 16, 2.4], [14, 22, 2.4], [14, 28, 2.4],
    [20, 4, 2.6], [20, 10, 2.4], [20, 16, 2.4],
    [26, 4, 2.8], [26, 10, 2.6],
  ];
  const redDots: [number, number, number][] = [
    [20, 22, 3.2], [20, 28, 2.8],
    [26, 16, 3.0], [26, 22, 2.8], [26, 28, 2.4],
    [32, 10, 3.4], [32, 16, 3.0], [32, 22, 2.6],
    [38, 4, 3.6], [38, 10, 3.2], [38, 16, 2.8],
  ];

  if (variant === 'icon') {
    return (
      <svg width="36" height="36" viewBox="0 0 44 44" fill="none" className={className}>
        {navyDots.map(([cx, cy, r], i) => (
          <circle key={`n${i}`} cx={cx} cy={cy} r={r} fill={navy} />
        ))}
        {redDots.map(([cx, cy, r], i) => (
          <circle key={`r${i}`} cx={cx} cy={cy} r={r} fill={red} />
        ))}
        <text x="18" y="44" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="13" fill={navy} letterSpacing="-0.5">OEA</text>
      </svg>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
          {navyDots.map(([cx, cy, r], i) => (
            <circle key={`n${i}`} cx={cx} cy={cy} r={r} fill={navy} />
          ))}
          {redDots.map(([cx, cy, r], i) => (
            <circle key={`r${i}`} cx={cx} cy={cy} r={r} fill={red} />
          ))}
        </svg>
        <div>
          <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 800, fontSize: '22px', color: navy, lineHeight: 1, letterSpacing: '-0.5px' }}>
            OEA
          </p>
          <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '8px', color: subText, letterSpacing: '1.5px', textTransform: 'uppercase' }}>
            ADUANAS CHILE
          </p>
        </div>
      </div>
    );
  }

  // full variant
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="flex items-end gap-2">
        <svg width="80" height="68" viewBox="0 0 44 44" fill="none">
          {navyDots.map(([cx, cy, r], i) => (
            <circle key={`n${i}`} cx={cx} cy={cy} r={r} fill={navy} />
          ))}
          {redDots.map(([cx, cy, r], i) => (
            <circle key={`r${i}`} cx={cx} cy={cy} r={r} fill={red} />
          ))}
        </svg>
        <div className="pb-1">
          <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: '52px', color: navy, lineHeight: 0.9, letterSpacing: '-2px' }}>
            OEA
          </p>
          <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '10px', color: subText, letterSpacing: '2.5px', textTransform: 'uppercase' }}>
            ADUANAS CHILE
          </p>
        </div>
      </div>
      <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 500, fontSize: '16px', color: red, textAlign: 'center', marginTop: '6px' }}>
        Operador Económico Autorizado
      </p>
    </div>
  );
}

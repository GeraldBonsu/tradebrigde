import { tk } from '../../lib/tokens';

export function QRCode({ seed = 'tradebridge', size = 168, fg, bg = '#fff' }) {
  const fgColor = fg || tk.teal;
  const n = 21;
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const rnd = () => { h = (h * 1103515245 + 12345) & 0x7fffffff; return h / 0x7fffffff; };
  const cells = [];
  const isFinder = (row, col) => (row < 7 && col < 7) || (row < 7 && col >= n - 7) || (row >= n - 7 && col < 7);
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      if (isFinder(row, col)) continue;
      if (rnd() > 0.55) cells.push([row, col]);
    }
  }
  const u = size / n;
  const finder = (x, y) => (
    <g key={`f${x}${y}`}>
      <rect x={x * u} y={y * u} width={7 * u} height={7 * u} rx={u} fill={fgColor} />
      <rect x={(x + 1) * u} y={(y + 1) * u} width={5 * u} height={5 * u} rx={u * 0.7} fill={bg} />
      <rect x={(x + 2) * u} y={(y + 2) * u} width={3 * u} height={3 * u} rx={u * 0.5} fill={fgColor} />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ display: 'block' }}>
      <rect width={size} height={size} rx={10} fill={bg} />
      {cells.map(([row, col], i) => (
        <rect key={i} x={col * u + u * 0.1} y={row * u + u * 0.1} width={u * 0.8} height={u * 0.8} rx={u * 0.28} fill={fgColor} />
      ))}
      {finder(0, 0)}{finder(n - 7, 0)}{finder(0, n - 7)}
      <rect x={size / 2 - u * 2.6} y={size / 2 - u * 2.6} width={u * 5.2} height={u * 5.2} rx={u * 1.4} fill={bg} />
      <g transform={`translate(${size / 2 - u * 1.8}, ${size / 2 - u * 1.9}) scale(${u * 0.028})`}>
        <path d="M 25 70 Q 25 24 65 24 Q 105 24 105 70" stroke={fgColor} strokeWidth={13} fill="none" strokeLinecap="round" />
        <rect x="17" y="66" width="15" height="46" rx="3.5" fill={fgColor} />
        <rect x="98" y="66" width="15" height="46" rx="3.5" fill={fgColor} />
        <rect x="9" y="110" width="112" height="7" rx="3" fill={fgColor} />
      </g>
    </svg>
  );
}

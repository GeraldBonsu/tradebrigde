import { tk, SANS } from '../../lib/tokens';

function getInitials(name) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

const tones = [tk.teal, tk.accentDark, '#5B6F4E', '#7A5A3A'];

export default function Avatar({ name = '?', size = 44, toneColor }) {
  const initials = getInitials(name);
  const bg = toneColor || tones[(name.charCodeAt(0) || 0) % tones.length];
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.32,
      background: bg, color: '#fff',
      display: 'grid', placeItems: 'center',
      fontWeight: 600, fontSize: size * 0.38,
      flexShrink: 0, letterSpacing: -0.3,
      fontFamily: SANS,
    }}>
      {initials}
    </div>
  );
}

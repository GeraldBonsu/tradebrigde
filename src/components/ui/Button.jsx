import { useState } from 'react';
import { tk, SANS } from '../../lib/tokens';

const palettes = {
  primary: { bg: tk.accent, fg: tk.tealDark, line: 'transparent', shadow: '0 1px 0 ' + tk.accentDark },
  teal:    { bg: tk.teal, fg: '#fff', line: 'transparent', shadow: '0 1px 0 ' + tk.tealDeep },
  ghost:   { bg: 'transparent', fg: tk.teal, line: tk.tealLine, shadow: 'none' },
  soft:    { bg: tk.tealSoft, fg: tk.teal, line: 'transparent', shadow: 'none' },
  danger:  { bg: tk.dangerSoft, fg: tk.danger, line: 'transparent', shadow: 'none' },
};

const heights = { sm: 38, md: 46, lg: 54 };

export default function Button({
  children,
  variant = 'primary',
  size = 'lg',
  icon,
  iconRight,
  disabled,
  full = true,
  onClick,
  style,
  loading,
}) {
  const [pressed, setPressed] = useState(false);
  const pal = palettes[variant] || palettes.primary;
  const h = heights[size] || 54;

  return (
    <button
      onClick={disabled || loading ? undefined : onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      style={{
        width: full ? '100%' : 'auto',
        height: h,
        border: '1.5px solid ' + pal.line,
        borderRadius: 15,
        background: pal.bg,
        color: pal.fg,
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: size === 'sm' ? 14.5 : 16.5,
        letterSpacing: -0.2,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
        cursor: (disabled || loading) ? 'default' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        boxShadow: pressed ? 'none' : pal.shadow,
        transform: pressed ? 'translateY(1px)' : 'none',
        transition: 'transform .08s, box-shadow .08s, opacity .15s',
        padding: '0 18px',
        WebkitTapHighlightColor: 'transparent',
        ...style,
      }}
    >
      {loading ? (
        <span style={{
          width: 16, height: 16, border: '2px solid currentColor',
          borderTopColor: 'transparent', borderRadius: 999,
          animation: 'tb-spin .7s linear infinite',
        }} />
      ) : (
        <>
          {icon}
          {children}
          {iconRight}
        </>
      )}
    </button>
  );
}

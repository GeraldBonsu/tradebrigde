import { useState } from 'react';
import { tk, SANS, MONO } from '../../lib/tokens';

export function Field({ label, value, onChange, placeholder, prefix, type = 'text', hint, big, mono, inputMode, suffix, autoFocus }) {
  const [focused, setFocused] = useState(false);
  return (
    <label style={{ display: 'block' }}>
      {label && (
        <div style={{ fontSize: 13, fontWeight: 600, color: tk.ink2, marginBottom: 7, letterSpacing: -0.1 }}>
          {label}
        </div>
      )}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: tk.paper,
        border: '1.5px solid ' + (focused ? tk.teal : tk.line),
        borderRadius: 14, padding: big ? '0 16px' : '0 14px',
        height: big ? 64 : 52, transition: 'border-color .15s',
        boxShadow: focused ? '0 0 0 4px ' + tk.tealSoft : 'none',
      }}>
        {prefix && (
          <span style={{ color: tk.ink3, fontWeight: 600, fontSize: big ? 26 : 16, fontFamily: mono ? MONO : SANS }}>
            {prefix}
          </span>
        )}
        <input
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
          type={type}
          inputMode={inputMode}
          autoFocus={autoFocus}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'transparent', minWidth: 0,
            fontFamily: mono ? MONO : SANS, fontWeight: big ? 600 : 500,
            fontSize: big ? 30 : 16, color: tk.ink,
            letterSpacing: big ? -0.5 : -0.1,
            fontVariantNumeric: 'tabular-nums',
          }}
        />
        {suffix && (
          <span style={{ color: tk.ink3, fontWeight: 500, fontSize: 14 }}>{suffix}</span>
        )}
      </div>
      {hint && <div style={{ fontSize: 12, color: tk.ink3, marginTop: 6 }}>{hint}</div>}
    </label>
  );
}

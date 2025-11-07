import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [on, setOn] = useState(() => localStorage.getItem('bb_theme') === 'neon');
  useEffect(() => {
    localStorage.setItem('bb_theme', on ? 'neon' : 'default');
    document.documentElement.dataset.theme = on ? 'neon' : 'default';
  }, [on]);
  return (
    <button
      aria-label="Toggle neon glow"
      onClick={() => setOn(v => !v)}
      className={`relative w-16 h-8 rounded-full border ${on ? 'border-[rgba(0,229,194,0.6)] shadow-[0_0_0_1px_rgba(0,229,194,0.4),0_0_30px_rgba(0,229,194,0.25)]' : 'border-white/15'} bg-black/30`}
    >
      <span className={`absolute top-0.5 left-0.5 h-7 w-7 rounded-full transition-all ${on ? 'translate-x-8 bg-[--neon-teal]' : 'bg-white/20'}`} />
    </button>
  );
}

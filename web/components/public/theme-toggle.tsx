'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

const key = 'circleup-theme';
type Theme = 'light' | 'dark';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    function sync() {
      const selected = document.documentElement.dataset.publicTheme;
      setDark(selected === 'dark' || (!selected && media.matches));
    }
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
  function toggle() {
    const root = document.documentElement;
    const current = root.dataset.publicTheme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next: Theme = current === 'dark' ? 'light' : 'dark';
    root.dataset.publicTheme = next;
    try { localStorage.setItem(key, next); } catch { /* The current page still works when storage is unavailable. */ }
    setDark(next === 'dark');
  }
  return <button className="theme-toggle" type="button" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>
    <Moon className="theme-moon" size={20} aria-hidden="true"/><Sun className="theme-sun" size={20} aria-hidden="true"/>
  </button>;
}

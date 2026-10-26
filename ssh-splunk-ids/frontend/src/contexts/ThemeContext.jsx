import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  /**
   * Toggles the theme with a circular "expand from click point" reveal,
   * using the View Transitions API. `origin` is optional {x, y} viewport
   * coordinates (e.g. from a click event) to expand the circle from;
   * defaults to the center of the screen if omitted.
   * Falls back to an instant switch in browsers that don't support the
   * View Transitions API (e.g. Firefox) — the toggle still works, just
   * without the animation.
   */
  const toggleTheme = useCallback((origin) => {
    const x = origin?.x ?? window.innerWidth / 2;
    const y = origin?.y ?? window.innerHeight / 2;

    if (!document.startViewTransition) {
      setIsDark((prev) => !prev);
      return;
    }

    const root = document.documentElement;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    root.style.setProperty('--theme-toggle-x', `${x}px`);
    root.style.setProperty('--theme-toggle-y', `${y}px`);
    root.style.setProperty('--theme-toggle-radius', `${endRadius}px`);

    document.startViewTransition(() => {
      setIsDark((prev) => !prev);
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

import { useState, useEffect, useCallback } from 'react';

const THEME_KEY = 'pos_theme';
const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark'
};

export const useTheme = () => {
  const [theme, setTheme] = useState(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      return savedTheme || THEME_MODES.LIGHT;
    } catch (error) {
      console.error('Error reading theme from localStorage:', error);
      return THEME_MODES.LIGHT;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
      // Update DOM
      const root = document.documentElement;
      root.setAttribute('data-theme', theme);
      
      if (theme === THEME_MODES.DARK) {
        root.style.colorScheme = 'dark';
      } else {
        root.style.colorScheme = 'light';
      }
    } catch (error) {
      console.error('Error saving theme to localStorage:', error);
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme =>
      prevTheme === THEME_MODES.LIGHT ? THEME_MODES.DARK : THEME_MODES.LIGHT
    );
  }, []);

  const setLightTheme = useCallback(() => setTheme(THEME_MODES.LIGHT), []);
  const setDarkTheme = useCallback(() => setTheme(THEME_MODES.DARK), []);

  return {
    theme,
    toggleTheme,
    setLightTheme,
    setDarkTheme,
    isDark: theme === THEME_MODES.DARK
  };
};

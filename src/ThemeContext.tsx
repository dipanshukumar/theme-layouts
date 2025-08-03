import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { themes } from './themes';
import type { Theme } from './themes';

interface ThemeContextType {
  currentTheme: string;
  theme: Theme;
  setTheme: (themeName: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<string>('minimalist');

  const setTheme = (themeName: string) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
      localStorage.setItem('theme', themeName);
      
      // Apply theme to CSS custom properties
      const theme = themes[themeName];
      const root = document.documentElement;
      
      Object.entries(theme.colors).forEach(([key, value]) => {
        root.style.setProperty(`--color-${key}`, value);
      });
      
      // Apply font family
      root.style.setProperty('--font-family', theme.fontFamily);
      
      // Apply font sizes
      Object.entries(theme.fontSize).forEach(([key, value]) => {
        root.style.setProperty(`--font-size-${key}`, value);
      });
      
      // Apply spacing
      Object.entries(theme.spacing).forEach(([key, value]) => {
        root.style.setProperty(`--spacing-${key}`, value);
      });
      
      // Apply border radius
      root.style.setProperty('--border-radius', theme.borderRadius);
      
      // Apply layout class
      root.className = `theme-${theme.layout}`;
    }
  };

  useEffect(() => {
    // Load saved theme from localStorage or default to minimalist
    const savedTheme = localStorage.getItem('theme') || 'minimalist';
    setTheme(savedTheme);
  }, []);

  const theme = themes[currentTheme];

  return (
    <ThemeContext.Provider value={{ currentTheme, theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}; 
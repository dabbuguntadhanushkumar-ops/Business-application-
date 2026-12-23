import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ThemeToggleProps {
  inverted?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ inverted = false }) => {
  const { darkMode, toggleDarkMode } = useApp();

  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
      title={darkMode ? 'Light mode' : 'Dark mode'}
      className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-150 shrink-0 ${
        inverted
          ? 'bg-light-primary text-light-on-primary hover:bg-light-primary/80'
          : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
      }`}
    >
      {darkMode ? (
        <Sun className="w-[18px] h-[18px] text-gold" aria-hidden="true" />
      ) : (
        <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
      )}
    </button>
  );
};

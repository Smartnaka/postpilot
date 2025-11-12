
import React from 'react';
import type { Theme } from '../types';
import { SunIcon } from './icons/SunIcon';
import { MoonIcon } from './icons/MoonIcon';
import { MenuIcon } from './icons/MenuIcon';

interface HeaderProps {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, setTheme, onMenuClick }) => {
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="flex-shrink-0 bg-white dark:bg-gray-800/50 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 px-4 sm:px-6 h-16 flex items-center justify-between z-10">
      <div className="flex items-center">
         <button
          onClick={onMenuClick}
          className="lg:hidden mr-4 p-2 rounded-md text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <MenuIcon className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 3.25a1 1 0 0 0-1.5-.866l-18 10a1 1 0 0 0 0 1.732l18 10A1 1 0 0 0 22 20.75V3.25ZM4.331 12.5l14.004-7.778v15.556L4.331 12.5Z"/>
            </svg>
            <span className="font-bold text-xl text-gray-800 dark:text-white">PostPilot</span>
        </div>
      </div>
      <div className="flex items-center">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
        </button>
      </div>
    </header>
  );
};

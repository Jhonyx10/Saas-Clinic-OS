import React from 'react';
import { useTheme } from '@/Contexts/ThemeContext';

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            className="relative h-8 w-14 rounded-full bg-gray-200 dark:bg-gray-800 p-1 transition-colors duration-500 focus:outline-none focus:ring-4 focus:ring-blue-500/20 group"
            aria-label="Toggle Theme"
        >
            <div className={`flex h-6 w-6 items-center justify-center rounded-full bg-white dark:bg-gray-900 shadow-md transform transition-transform duration-500 ${theme === 'dark' ? 'translate-x-6' : 'translate-x-0'}`}>
                {theme === 'light' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707" />
                    </svg>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                )}
            </div>

            {/* Ambient indicator for current theme */}
            <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${theme === 'light' ? 'shadow-[inset_0_0_10px_rgba(245,158,11,0.2)]' : 'shadow-[inset_0_0_10px_rgba(96,165,250,0.2)]'}`} />
        </button>
    );
}

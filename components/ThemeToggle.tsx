import React from 'react';

interface ThemeToggleProps {
    isDarkMode: boolean;
    setIsDarkMode: (value: boolean) => void;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDarkMode, setIsDarkMode }) => {
    return (
        <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="w-12 h-12 rounded-full flex items-center justify-center text-yellow-400 text-2xl transition-all duration-300 focus:outline-none"
            aria-label="Toggle theme"
        >
            {isDarkMode ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
        </button>
    );
};

export default ThemeToggle;

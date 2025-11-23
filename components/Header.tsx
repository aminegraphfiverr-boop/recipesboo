import React from 'react';
import { Page } from '../types';
import ThemeToggle from './ThemeToggle';

interface HeaderProps {
    page: Page;
    onMenuOpen: () => void;
    onBack: () => void;
    isDarkMode: boolean;
    setIsDarkMode: (value: boolean) => void;
}

const Header: React.FC<HeaderProps> = ({ page, onMenuOpen, onBack, isDarkMode, setIsDarkMode }) => {
    const showBackButton = page === 'recipes' || page === 'recipeDetail';
    const showMenuButton = page === 'categories' || page === 'privacy' || page === 'contact' || page === 'favorites';

    return (
        <header className="fixed top-0 left-0 right-0 bg-primary dark:bg-gray-800 h-16 shadow-lg flex justify-between items-center px-4 z-50 text-white">
            <div className="w-1/3 flex justify-start">
                {showBackButton && (
                    <button onClick={onBack} className="text-2xl p-2" aria-label="Go back">
                        <i className="fas fa-arrow-left"></i>
                    </button>
                )}
                {showMenuButton && (
                     <button onClick={onMenuOpen} className="text-2xl p-2" aria-label="Open menu">
                        <i className="fas fa-bars"></i>
                    </button>
                )}
            </div>
            <div className="w-1/3 text-center">
                 <h1 className="text-xl font-bold truncate">Recipe Book</h1>
            </div>
            <div className="w-1/3 flex justify-end">
                <ThemeToggle isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
            </div>
        </header>
    );
};

export default Header;

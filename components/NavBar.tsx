
import React from 'react';
import { Page } from '../types';

interface NavBarProps {
    page: Page;
    onHome: () => void;
    onBack: () => void;
}

const NavButton: React.FC<{ onClick: () => void; icon: string; isVisible: boolean }> = ({ onClick, icon, isVisible }) => (
    <button
        onClick={onClick}
        className={`text-white text-3xl transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
        <i className={`fas ${icon}`}></i>
    </button>
);


const NavBar: React.FC<NavBarProps> = ({ page, onHome, onBack }) => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-primary dark:bg-primary-dark h-16 shadow-lg flex justify-around items-center px-6 z-50">
            <NavButton onClick={onBack} icon="fa-arrow-left" isVisible={page !== 'categories'} />
            <NavButton onClick={onHome} icon="fa-home" isVisible={true} />
        </nav>
    );
};

export default NavBar;

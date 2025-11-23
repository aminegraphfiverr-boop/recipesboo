import React, { useState, useEffect } from 'react';
import useSound from '../hooks/useSound';
import { CLICK_SOUND_URL } from '../assets/clickSound';
import { Page } from '../types';

interface SideMenuProps {
    isOpen: boolean;
    onClose: () => void;
    onNavigate: (page: 'categories' | 'privacy' | 'contact' | 'favorites') => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose, onNavigate }) => {
    const playClickSound = useSound(CLICK_SOUND_URL);
    const [installPrompt, setInstallPrompt] = useState<any>(null);

    useEffect(() => {
        const handler = (e: any) => {
            // Prevent the mini-infobar from appearing on mobile
            e.preventDefault();
            // Stash the event so it can be triggered later.
            setInstallPrompt(e);
        };

        window.addEventListener('beforeinstallprompt', handler);

        return () => {
            window.removeEventListener('beforeinstallprompt', handler);
        };
    }, []);

    const handleNavigate = (page: 'categories' | 'privacy' | 'contact' | 'favorites') => {
        playClickSound();
        onNavigate(page);
        onClose();
    };

    const handleInstallClick = () => {
        if (installPrompt) {
            playClickSound();
            installPrompt.prompt();
            installPrompt.userChoice.then((choiceResult: any) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('User accepted the install prompt');
                    setInstallPrompt(null);
                } else {
                    console.log('User dismissed the install prompt');
                }
            });
            onClose();
        }
    };

    return (
        <>
            <div 
                className={`fixed inset-0 bg-black bg-opacity-50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
                aria-hidden="true"
            ></div>

            <div className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 shadow-xl z-[70] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                     <h2 className="text-2xl font-bold text-primary dark:text-primary-dark"><i className="fas fa-utensils mr-2"></i>Menu</h2>
                     <button onClick={onClose} className="text-gray-500 dark:text-gray-400 text-2xl" aria-label="Close menu"><i className="fas fa-times"></i></button>
                </div>
                <nav className="mt-4">
                    <a onClick={() => handleNavigate('categories')} className="flex items-center px-4 py-3 text-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                        <i className="fas fa-list-alt w-6 mr-3"></i>
                        Categories
                    </a>
                    <a onClick={() => handleNavigate('favorites')} className="flex items-center px-4 py-3 text-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                        <i className="fas fa-heart w-6 mr-3"></i>
                        Favorites
                    </a>
                    <a onClick={() => handleNavigate('privacy')} className="flex items-center px-4 py-3 text-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                        <i className="fas fa-shield-alt w-6 mr-3"></i>
                        Privacy Policy
                    </a>
                     <a onClick={() => handleNavigate('contact')} className="flex items-center px-4 py-3 text-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                        <i className="fas fa-envelope w-6 mr-3"></i>
                        Contact Us
                    </a>
                    
                    {installPrompt && (
                        <div className="border-t border-gray-200 dark:border-gray-700 mt-4 pt-4">
                            <a onClick={handleInstallClick} className="flex items-center px-4 py-3 text-lg text-primary font-bold dark:text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer">
                                <i className="fas fa-download w-6 mr-3"></i>
                                Install App
                            </a>
                        </div>
                    )}
                </nav>
            </div>
        </>
    );
};

export default SideMenu;
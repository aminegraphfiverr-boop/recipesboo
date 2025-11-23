import React, { useState, useEffect } from 'react';

interface SplashScreenProps {
    onLoadingComplete: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onLoadingComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(oldProgress => {
                if (oldProgress >= 100) {
                    clearInterval(timer);
                    setTimeout(onLoadingComplete, 300); 
                    return 100;
                }
                const newProgress = oldProgress + 2;
                return Math.min(newProgress, 100);
            });
        }, 40);

        return () => {
            clearInterval(timer);
        };
    }, [onLoadingComplete]);

    return (
        <div className="fixed inset-0 bg-gray-100 dark:bg-gray-900 flex flex-col justify-center items-center z-[100] transition-opacity duration-500">
            <div className="text-primary dark:text-primary-dark text-8xl mb-8 animate-pulse">
                <i className="fas fa-utensils"></i>
            </div>
            <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-6">Recipe Book</h1>
            <div className="w-3/4 max-w-sm bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden">
                <div 
                    className="bg-primary h-4 rounded-full transition-all duration-150 ease-linear"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
    );
};

export default SplashScreen;

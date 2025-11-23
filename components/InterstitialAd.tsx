import React, { useState, useEffect } from 'react';

interface InterstitialAdProps {
    onClose: () => void;
}

const InterstitialAd: React.FC<InterstitialAdProps> = ({ onClose }) => {
    const [countdown, setCountdown] = useState(3);

    useEffect(() => {
        if (countdown > 0) {
            const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center z-[100]">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-2xl text-center w-11/12 max-w-sm">
                <h2 className="text-2xl font-bold mb-4">Advertisement</h2>
                <p className="mb-6">This is a placeholder for an interstitial ad.</p>
                <button
                    onClick={onClose}
                    disabled={countdown > 0}
                    className="px-6 py-2 bg-primary text-white rounded-lg disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {countdown > 0 ? `Close in ${countdown}` : 'Close Ad'}
                </button>
            </div>
        </div>
    );
};

export default InterstitialAd;

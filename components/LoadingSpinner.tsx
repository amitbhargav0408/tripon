import React from 'react';
import { useEffect, useState } from 'react';

const loadingMessages = [
  "Consulting our world map...",
  "Packing your virtual bags...",
  "Finding the best hidden gems...",
  "Optimizing your travel route...",
  "Checking the weather forecast...",
  "Finalizing your adventure plan...",
];

const LoadingSpinner: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setMessageIndex(prevIndex => (prevIndex + 1) % loadingMessages.length);
        }, 2500);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center">
            <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
            <h2 className="mt-6 text-2xl font-semibold text-gray-700">Building Your Dream Trip</h2>
            <p className="mt-2 text-gray-500 transition-opacity duration-500">
                {loadingMessages[messageIndex]}
            </p>
        </div>
    );
};

export default LoadingSpinner;

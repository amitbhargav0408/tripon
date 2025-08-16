import React from 'react';

interface TabsProps {
    children: React.ReactNode;
}

export const Tabs: React.FC<TabsProps> = ({ children }) => (
    <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {children}
        </nav>
    </div>
);

interface TabProps {
    title: string;
    icon?: React.ReactNode;
    isActive?: boolean;
    onClick?: () => void;
}

export const Tab: React.FC<TabProps> = ({ title, icon, isActive = false, onClick }) => (
    <button
        onClick={onClick}
        className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center transition-colors duration-200
        ${isActive
            ? 'border-green-500 text-green-600'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        }`}
    >
        {icon}
        {title}
    </button>
);

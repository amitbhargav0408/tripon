import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ className = '', icon, ...props }) => {
    const hasIcon = icon !== undefined;
    return (
        <div className="relative">
            {icon}
            <input
                className={`block w-full px-4 py-2 text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 ${className}`}
                {...props}
            />
        </div>
    );
};

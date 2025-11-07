
import React from 'react';

interface ScaleProps {
    selectedValue: number | null;
    onSelect: (value: number) => void;
    disabled?: boolean;
}

const Scale: React.FC<ScaleProps> = ({ selectedValue, onSelect, disabled = false }) => {
    return (
        <div className="flex justify-between items-center bg-gray-800/60 p-2 rounded-lg shadow-inner">
            {[...Array(10)].map((_, i) => {
                const value = i + 1;
                const isSelected = selectedValue === value;
                const isBeforeSelected = selectedValue !== null && value < selectedValue;

                return (
                    <div key={value} className="flex-1 flex flex-col items-center group">
                        <button
                            onClick={() => !disabled && onSelect(value)}
                            className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-sm sm:text-base font-bold transition-all duration-300 z-10
                            ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
                            ${isSelected 
                                ? 'bg-teal-500 text-white ring-2 ring-teal-400 ring-offset-2 ring-offset-gray-900' 
                                : `bg-gray-700 text-gray-300 ${!disabled ? 'group-hover:bg-teal-600 group-hover:scale-110' : ''}`
                            }
                           `}
                        >
                            {value}
                        </button>
                        {value < 10 && (
                             <div className={`flex-1 h-1 w-full mt-[-18px] sm:mt-[-22px] transition-colors duration-500
                                ${isBeforeSelected ? 'bg-teal-500' : 'bg-gray-700'}
                             `}></div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default Scale;
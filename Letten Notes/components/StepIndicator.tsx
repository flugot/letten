import React from 'react';
import { Step } from '../types';

interface StepIndicatorProps {
    currentStep: Step;
}

const uniqueDisplaySteps = [
    { id: Step.VISION, title: "Vision & Standort" },
    { id: Step.ACTION_PLAN, title: "Schritte & Aktionsplan" },
];

// Helper to map multiple enum values to one display step
const getDisplayStep = (step: Step) => {
    if (step <= Step.CURRENT_STANDING_REASON) return Step.VISION;
    return step;
};


const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
    if (currentStep === Step.COMPLETE) {
        return null; // Don't show indicator on complete screen
    }
    
    const activeDisplayStep = getDisplayStep(currentStep);

    return (
        <aside className="w-full bg-gray-800/60 p-6 rounded-2xl shadow-lg border border-gray-700">
            <h2 className="text-lg font-semibold text-gray-200 mb-6">Euer Fortschritt</h2>
            <nav>
                <ul className="space-y-2">
                    {uniqueDisplaySteps.map((stepInfo, index) => {
                        const isActive = activeDisplayStep === stepInfo.id;
                        const isCompleted = activeDisplayStep > stepInfo.id;

                        return (
                             <li key={stepInfo.id} className="flex items-start">
                                <div className="flex flex-col items-center mr-4">
                                     <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 flex-shrink-0
                                        ${isActive ? 'bg-teal-500 text-white ring-2 ring-teal-400 ring-offset-2 ring-offset-gray-800' : ''}
                                        ${isCompleted ? 'bg-emerald-500 text-white' : ''}
                                        ${!isActive && !isCompleted ? 'bg-gray-700 text-gray-500' : ''}
                                    `}>
                                        {isCompleted ? (
                                             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                        ) : (
                                            <span>{index + 1}</span>
                                        )}
                                    </div>
                                    {index < uniqueDisplaySteps.length - 1 && (
                                        <div className={`w-0.5 h-10 mt-2 transition-colors duration-300 ${isCompleted ? 'bg-emerald-500' : 'bg-gray-700'}`}></div>
                                    )}
                                </div>
                                <div>
                                     <h3 className={`transition-colors duration-300 font-semibold ${isActive ? 'text-teal-300' : 'text-gray-300'} ${isCompleted ? 'text-emerald-300' : ''}`}>
                                        Schritt {index + 1}
                                    </h3>
                                    <p className={`text-sm transition-colors duration-300 ${isActive ? 'text-gray-300' : 'text-gray-400'}`}>
                                        {stepInfo.title}
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </aside>
    );
};

export default StepIndicator;
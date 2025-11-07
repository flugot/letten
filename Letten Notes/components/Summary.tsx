import React from 'react';
import { Step } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface SummaryProps {
    notes: Record<Step, string>;
    onDownloadPDF: () => void;
}

const stepTitles: Record<number, string> = {
    [Step.VISION]: "Schritt 1: Eure '10'",
    [Step.CURRENT_STANDING_REASON]: "Schritt 1.2: Euer Fortschritt",
    [Step.ACTION_PLAN]: "Schritt 2: Nächste Schritte & Aktionsplan",
};

const Summary: React.FC<SummaryProps> = ({ notes, onDownloadPDF }) => {
    const relevantSteps = [Step.VISION, Step.CURRENT_STANDING_REASON, Step.ACTION_PLAN];
    const hasNotes = relevantSteps.some(step => notes[step] && notes[step].trim() !== '');

    return (
        <div className="bg-gray-800/60 p-8 rounded-2xl shadow-lg border border-gray-700">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 mb-4">
                Individuelle Lernzeit
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
               Hier ist eine Zusammenfassung eurer Notizen.
            </p>

            <div id="notes-summary" className="text-left bg-gray-900/50 p-6 rounded-lg mb-8 max-h-[50vh] overflow-y-auto prose prose-invert max-w-none">
                 {hasNotes ? (
                    relevantSteps.map(step => (
                        notes[step] && (
                            <div key={step} className="mb-6 last:mb-0">
                                <h3 className="text-xl font-semibold text-cyan-400 !mb-3 !mt-0 border-b border-gray-600 pb-2">{stepTitles[step]}</h3>
                                <div dangerouslySetInnerHTML={{ __html: notes[step] }} />
                            </div>
                        )
                    ))
                 ) : (
                    <p className="text-gray-400 text-center">Es wurden keine Notizen gemacht.</p>
                 )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                 <button
                    onClick={onDownloadPDF}
                    className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50 disabled:bg-gray-500 disabled:cursor-not-allowed"
                    disabled={!hasNotes}
                >
                    <DownloadIcon />
                    <span>Als PDF</span>
                </button>
            </div>
        </div>
    );
};

export default Summary;
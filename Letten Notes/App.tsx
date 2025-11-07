import React, { useState } from 'react';
import { Step } from './types';
import Scale from './components/Scale';
import StepContent from './components/StepContent';
import StepIndicator from './components/StepIndicator';
import { ArrowRightIcon } from './components/icons/ArrowRightIcon';
import { ArrowLeftIcon } from './components/icons/ArrowLeftIcon';
import { RestartIcon } from './components/icons/RestartIcon';
import { motion, AnimatePresence } from 'framer-motion';
import Summary from './components/Summary';

// Fix: Augment the global Window interface for CDN libraries to resolve TypeScript errors.
declare global {
    interface Window {
        jspdf: any;
        html2canvas: any;
    }
}


const App: React.FC = () => {
    const [step, setStep] = useState<Step>(Step.VISION);
    const [currentSelection, setCurrentSelection] = useState<number | null>(null);
    const [notes, setNotes] = useState<Record<Step, string>>(
        Object.values(Step).filter(v => typeof v === 'number').reduce((acc, s) => ({...acc, [s as Step]: ''}), {}) as Record<Step, string>
    );

    const handleNoteChange = (content: string) => {
        setNotes(prev => ({ ...prev, [step]: content }));
    };

    const handleNext = () => {
        switch (step) {
            case Step.VISION:
                setStep(Step.CURRENT_STANDING);
                break;
            case Step.CURRENT_STANDING:
                 if (currentSelection !== null) setStep(Step.CURRENT_STANDING_REASON);
                break;
            case Step.CURRENT_STANDING_REASON:
                if (currentSelection === 10) {
                     setStep(Step.COMPLETE);
                } else {
                    setStep(Step.ACTION_PLAN);
                }
                break;
            case Step.ACTION_PLAN:
                setStep(Step.COMPLETE);
                break;
        }
    };

    const handleBack = () => {
        switch (step) {
            case Step.CURRENT_STANDING:
                setStep(Step.VISION);
                break;
            case Step.CURRENT_STANDING_REASON:
                setStep(Step.CURRENT_STANDING);
                break;
            case Step.ACTION_PLAN:
                setStep(Step.CURRENT_STANDING_REASON);
                break;
            case Step.COMPLETE:
                setStep(Step.ACTION_PLAN);
                break;
        }
    };

    const handleRestart = () => {
        setStep(Step.VISION);
        setCurrentSelection(null);
        setNotes(
             Object.values(Step).filter(v => typeof v === 'number').reduce((acc, s) => ({...acc, [s as Step]: ''}), {}) as Record<Step, string>
        );
    };

    const isNextDisabled = (): boolean => {
        if (step === Step.CURRENT_STANDING) return currentSelection === null;
        return false;
    };

    const isBackVisible = (): boolean => {
        return step !== Step.VISION && step !== Step.COMPLETE;
    };

    const getNotesAsHtml = () => {
        const stepTitles: Record<number, string> = {
            [Step.VISION]: "Schritt 1: Eure '10'",
            [Step.CURRENT_STANDING_REASON]: "Schritt 1.2: Euer Fortschritt",
            [Step.ACTION_PLAN]: "Schritt 2: Nächste Schritte & Aktionsplan",
        };

        let htmlString = `<style>.prose h2 { margin-top: 1.5em; margin-bottom: 0.5em; padding-bottom: 0.25em; border-bottom: 1px solid #4A5568; } .prose div { margin-top: 0.5em; }</style>`;
        htmlString += `<div class="prose"><h1>Individuelle Lernzeit</h1>`;
        
        const relevantSteps = [Step.VISION, Step.CURRENT_STANDING_REASON, Step.ACTION_PLAN];

        relevantSteps.forEach(s => {
            if (notes[s]) {
                htmlString += `<h2>${stepTitles[s]}</h2>`;
                htmlString += `<div>${notes[s]}</div>`;
            }
        });
        htmlString += `</div>`;
        return htmlString;
    };

    const handleDownloadPDF = () => {
        const tempContainer = document.createElement('div');
        // Styles for rendering offscreen but with correct layout
        tempContainer.style.position = 'absolute';
        tempContainer.style.left = '-9999px';
        tempContainer.style.width = '8.5in'; // Standard page width for better layouting
        tempContainer.style.padding = '1in';
        tempContainer.style.background = 'white';
        tempContainer.style.color = 'black';
        
        const content = getNotesAsHtml();
        tempContainer.innerHTML = content.replace(/prose-invert/g, ''); // Remove dark-mode styles for PDF
        document.body.appendChild(tempContainer);

        window.html2canvas(tempContainer, { scale: 2 }).then(canvas => {
            document.body.removeChild(tempContainer);
            const imgData = canvas.toDataURL('image/png');
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({ orientation: 'p', unit: 'in', format: 'a4' });
            
            const imgProps = pdf.getImageProperties(imgData);
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
            
            let heightLeft = pdfHeight;
            let position = 0;
            const pageMargin = 0.5; // 0.5 inch margin

            pdf.addImage(imgData, 'PNG', pageMargin, position, pdfWidth - (pageMargin*2), pdfHeight - (pageMargin*2));
            heightLeft -= pdf.internal.pageSize.getHeight();

            while (heightLeft >= 0) {
              position = heightLeft - pdfHeight;
              pdf.addPage();
              pdf.addImage(imgData, 'PNG', pageMargin, position, pdfWidth - (pageMargin*2), pdfHeight - (pageMargin*2));
              heightLeft -= pdf.internal.pageSize.getHeight();
            }
            
            pdf.save('lernvision-notizen.pdf');
        });
    };

    const renderContent = () => {
        if (step === Step.COMPLETE) {
            return (
                 <motion.div
                    key="complete"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full"
                >
                    <Summary
                        notes={notes}
                        onDownloadPDF={handleDownloadPDF}
                    />
                    <div className="mt-8 text-center">
                        <button
                            onClick={handleRestart}
                            className="flex items-center justify-center gap-2 px-8 py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50 mx-auto"
                        >
                            <RestartIcon />
                            <span>Nochmal starten</span>
                        </button>
                    </div>
                </motion.div>
            );
        }

        return (
            <div className="w-full max-w-3xl mx-auto">
                 <AnimatePresence mode="wait">
                    <motion.div
                        key={step}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <StepContent
                            step={step}
                            currentSelection={currentSelection}
                            noteContent={notes[step] || ''}
                            onNoteChange={handleNoteChange}
                        />
                    </motion.div>
                </AnimatePresence>
                <div className="mt-8 flex justify-between items-center">
                    <div>
                        {isBackVisible() && (
                             <button
                                onClick={handleBack}
                                className="flex items-center gap-2 px-6 py-3 bg-gray-700 text-white font-semibold rounded-lg shadow-md hover:bg-gray-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-opacity-50"
                            >
                                <ArrowLeftIcon />
                                <span>Zurück</span>
                            </button>
                        )}
                    </div>
                    <button
                        onClick={handleNext}
                        disabled={isNextDisabled()}
                        className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50"
                    >
                        <span>{step === Step.ACTION_PLAN || (step === Step.CURRENT_STANDING_REASON && currentSelection === 10) ? 'Abschließen' : 'Weiter'}</span>
                        <ArrowRightIcon />
                    </button>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-8 flex items-center">
             <div className="w-full max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
                    {/* Main Content */}
                    <div className="flex-1 lg:w-2/3">
                        <main className="w-full flex-grow flex flex-col justify-center">
                            <div className="w-full mb-8">
                                <Scale 
                                    selectedValue={currentSelection} 
                                    onSelect={setCurrentSelection} 
                                    disabled={step !== Step.CURRENT_STANDING} />
                            </div>
                            {renderContent()}
                        </main>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:w-1/3 lg:sticky lg:top-8 self-start">
                        <StepIndicator currentStep={step} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
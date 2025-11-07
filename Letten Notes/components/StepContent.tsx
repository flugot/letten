import React from 'react';
import { Step } from '../types';
import RichTextInput from './RichTextInput';

interface StepContentProps {
    step: Step;
    currentSelection: number | null;
    noteContent: string;
    onNoteChange: (content: string) => void;
}

const StepContent: React.FC<StepContentProps> = ({ step, currentSelection, noteContent, onNoteChange }) => {
    const renderStep = () => {
        switch (step) {
            case Step.VISION:
                return (
                    <>
                        <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Schritt 1: Definiert eure '10'</h2>
                        <h3 className="text-xl font-semibold text-gray-100 mb-2">Stellt euch vor, es geschieht ein Wunder!</h3>
                        <p className="text-gray-300 mb-2">Ihr kommt nach den Sommerferien in die Schule zurück und die individuelle Lernzeit funktioniert perfekt. Ihr müsst nicht wissen, wie ihr das mit eurer Klasse geschafft habt.</p>
                        <p className="text-sm text-gray-400 mb-4">
                           Berücksichtigt diese Unterfragen: Was tun die Schülerinnen und Schüler am Anfang der Stunde? Wie arbeiten sie während der Stunde? Wie ist die Stimmung in der Klasse? Was tut ihr als Fachpersonen in dieser Zeit? Welche Fachperson hat welche Rolle? Wie fühlt sich das für die Schülerinnen und Schüler an? Wie sieht der Abschluss der Stunde aus? Wo bewegen sich die Schülerinnen und Schüler während der Stunde? Mit welchen Materialien und Hilfsmitteln arbeiten die Kinder?
                        </p>
                        <p className="text-sm text-yellow-400 mt-4">Bitte verweilt bei diesem Schritt ein wenig.</p>
                    </>
                );

            case Step.CURRENT_STANDING:
                return (
                    <div className="text-center min-h-[12rem] flex flex-col justify-center">
                        <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Schritt 1.1: Wo steht ihr jetzt?</h2>
                        <p className="text-gray-300 mb-4">Wenn ihr an eure Vision von einer '10' denkt, wo steht ihr gerade? Wählt eure aktuelle Position auf der Skala oben aus.</p>
                        {currentSelection !== null && (
                             <p className="mt-6 text-lg text-green-400 font-medium animate-pulse">
                                Super, ihr seid schon bei einer {currentSelection}!
                            </p>
                        )}
                    </div>
                );
                
            case Step.CURRENT_STANDING_REASON:
                return (
                    <>
                        <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Schritt 1.2: Erkennt euren Fortschritt an</h2>
                        <p className="text-gray-300 mb-4">Ihr seid schon bei einer <span className="font-bold text-teal-400">{currentSelection}</span>. Was tut ihr bereits, das euch hierher gebracht hat und nicht auf eine niedrigere Stufe?</p>
                    </>
                );

            case Step.ACTION_PLAN:
                 return (
                    <>
                        <h2 className="text-2xl font-semibold text-cyan-400 mb-4">Schritt 2: Nächste Schritte & Aktionsplan</h2>
                        <p className="text-gray-300 mb-4">Definiert nun die nächsten konkreten Schritte und erstellt einen Aktionsplan, um eure Vision zu erreichen. Nutzt die folgenden Leitfragen für eure Diskussion:</p>
                        
                        <h3 className="text-lg font-semibold text-gray-200 mt-4 mb-2">Nächste Schritte definieren:</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-2 pl-2">
                            <li>Was sind die nächsten drei Schritte, die ihr angehen solltet, damit ihr in Richtung '10' kommt?</li>
                            <li>Woran merkt ihr, dass diese Schritte erfüllt sind?</li>
                            <li>Woran merken es andere Menschen (z.B. SHP, Eltern, SL, Kolleg*innen, ...)?</li>
                            <li>Was braucht ihr dazu? (Material, Personen, Kompetenzen)</li>
                            <li>Wo könnt ihr euch Hilfe holen?</li>
                        </ul>

                        <h3 className="text-lg font-semibold text-gray-200 mt-6 mb-2">Aktionsplan erstellen:</h3>
                        <ul className="list-disc list-inside text-gray-300 space-y-2 pl-2">
                            <li>Was probieren wir schon aus in diesem Schuljahr?</li>
                            <li>Woran arbeiten wir weiter?</li>
                            <li>Was machen wir wann gemeinsam und was teilen wir auf?</li>
                            <li>Wer macht was bis wann?</li>
                            <li>Wann und wie sprechen wir über die weitere Entwicklung?</li>
                        </ul>
                    </>
                );
            
            default:
                return null;
        }
    };
    
    const getNoteTitle = (step: Step): string => {
        switch (step) {
            case Step.VISION:
                return "Hält eure Vision in ein paar positiv formulierten Sätzen fest.";
            case Step.CURRENT_STANDING_REASON:
                return "Hält fest, was ihr bereits gut macht.";
            case Step.ACTION_PLAN:
                return "Hält eure nächsten Schritte fest.";
            default:
                return "Eure Notizen zu diesem Schritt:";
        }
    };

    const showEditor = ![Step.CURRENT_STANDING].includes(step);

    return (
        <div className="bg-gray-800/60 p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-700">
            {renderStep()}
            {showEditor && (
                <div className="mt-6 border-t border-gray-600/70 pt-6">
                    <h4 className="text-lg font-semibold text-gray-300 mb-3">{getNoteTitle(step)}</h4>
                    <RichTextInput key={step} defaultValue={noteContent} onChange={onNoteChange} />
                </div>
            )}
        </div>
    );
};

export default StepContent;
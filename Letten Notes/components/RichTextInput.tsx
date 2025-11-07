import React, { useRef, useEffect } from 'react';
import { ListBulletedIcon } from './icons/ListBulletedIcon';
import { ListNumberedIcon } from './icons/ListNumberedIcon';
import { IndentIcon } from './icons/IndentIcon';
import { OutdentIcon } from './icons/OutdentIcon';


interface RichTextInputProps {
    defaultValue: string;
    onChange: (value: string) => void;
}

const FONT_FAMILIES = ['Arial', 'Verdana', 'Times New Roman', 'Courier New', 'Georgia', 'Helvetica', 'sans-serif'];
const FONT_SIZES = [
    { label: 'Sehr klein', value: '1'},
    { label: 'Klein', value: '2'},
    { label: 'Normal', value: '3'},
    { label: 'Mittel', value: '4'},
    { label: 'Groß', value: '5'},
    { label: 'Sehr groß', value: '6'},
    { label: 'Riesig', value: '7'}
];

const RichTextInput: React.FC<RichTextInputProps> = ({ defaultValue, onChange }) => {
    const editorRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        if (editorRef.current) {
            editorRef.current.innerHTML = defaultValue;
        }
        // This effect runs only once when the component mounts.
        // The `key` prop on the parent component ensures this component
        // remounts (and thus gets the correct initial value) when the step changes.
    }, []);

    const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
        const newHTML = e.currentTarget.innerHTML;
        onChange(newHTML);
    };

    const execCmd = (command: string, valueArg?: string) => {
        document.execCommand(command, false, valueArg);
        if (editorRef.current) {
            editorRef.current.focus();
            onChange(editorRef.current.innerHTML);
        }
    };

    return (
        <div className="border border-gray-300 rounded-lg bg-white shadow-inner text-black">
            <div className="toolbar flex flex-wrap items-center gap-2 p-2 border-b border-gray-300 bg-gray-50 rounded-t-lg">
                <button onClick={() => execCmd('bold')} title="Fett" className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-200 font-bold transition-colors">B</button>
                <button onClick={() => execCmd('underline')} title="Unterstrichen" className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-200 underline transition-colors">U</button>
                <div className="h-6 w-px bg-gray-300"></div>
                <button onClick={() => execCmd('insertUnorderedList')} title="Aufzählung" className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-200 transition-colors"><ListBulletedIcon /></button>
                <button onClick={() => execCmd('insertOrderedList')} title="Nummerierte Liste" className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-200 transition-colors"><ListNumberedIcon /></button>
                <button onClick={() => execCmd('outdent')} title="Einzug verkleinern" className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-200 transition-colors"><OutdentIcon /></button>
                <button onClick={() => execCmd('indent')} title="Einzug vergrößern" className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-200 transition-colors"><IndentIcon /></button>
                <div className="h-6 w-px bg-gray-300"></div>
                <select onChange={(e) => execCmd('fontName', e.target.value)} title="Schriftart" className="bg-gray-100 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 h-8">
                    {FONT_FAMILIES.map(font => <option key={font} value={font} style={{fontFamily: font}}>{font}</option>)}
                </select>
                <select onChange={(e) => execCmd('fontSize', e.target.value)} defaultValue="3" title="Schriftgröße" className="bg-gray-100 border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 h-8">
                    {FONT_SIZES.map(size => <option key={size.value} value={size.value}>{size.label}</option>)}
                </select>
                <div className="relative w-8 h-8" title="Schriftfarbe">
                    <input
                        type="color"
                        defaultValue="#000000"
                        onChange={(e) => execCmd('foreColor', e.target.value)}
                        className="absolute inset-0 opacity-0 w-full h-full cursor-pointer"
                    />
                    <div className="w-full h-full rounded p-1 flex items-center justify-center hover:bg-gray-200 transition-colors pointer-events-none">
                        <span className="font-bold text-lg border-b-2 border-current">A</span>
                    </div>
                </div>
            </div>
            <div
                ref={editorRef}
                contentEditable
                onInput={handleInput}
                className="prose max-w-none p-4 min-h-[150px] focus:outline-none rounded-b-lg"
            />
        </div>
    );
};

export default RichTextInput;
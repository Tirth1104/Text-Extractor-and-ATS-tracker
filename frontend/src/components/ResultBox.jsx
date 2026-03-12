import React from 'react';
import { Copy, Download, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ResultBox = ({ text, confidence }) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        toast.success('Text copied to clipboard!', {
            style: {
                borderRadius: '10px',
                background: '#333',
                color: '#fff',
            },
        });
        setTimeout(() => setCopied(false), 2000);
    };

    const handleDownload = () => {
        const element = document.createElement("a");
        const file = new Blob([text], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "extracted_text.txt";
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
    };

    if (!text) return null;

    return (
        <div className="w-full mt-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl shadow-sm flex flex-col h-full min-h-[500px] transition-colors">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50 rounded-t-xl transition-colors">
                <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-700 dark:text-gray-300">Extracted Text</span>
                    {confidence && (
                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-500/20">
                            {confidence}% Accuracy
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                        {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'Copied' : 'Copy'}
                    </button>
                    <button
                        onClick={handleDownload}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-indigo-600 dark:bg-indigo-500 border border-indigo-700 dark:border-indigo-600 rounded-lg hover:bg-indigo-700 dark:hover:bg-indigo-600 transition-colors"
                    >
                        <Download className="w-4 h-4" />
                        Save TXT
                    </button>
                </div>
            </div>
            <div className="flex-1 p-4 bg-white dark:bg-gray-900 rounded-b-xl flex flex-col transition-colors">
                <textarea
                    className="box-border w-full max-w-full flex-1 min-h-[500px] p-4 text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:border-indigo-300 dark:focus:border-indigo-500 focus:bg-white dark:focus:bg-gray-900 focus:ring focus:ring-indigo-200 dark:focus:ring-indigo-500/30 focus:ring-opacity-50 transition-colors resize shadow-inner aspect-[4/3] sm:aspect-auto"
                    readOnly
                    value={text}
                />
            </div>
        </div>
    );
};

export default ResultBox;

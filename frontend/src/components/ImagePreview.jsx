import React from 'react';
import { X, Image as ImageIcon, FileText } from 'lucide-react';

const ImagePreview = ({ file, previewUrl, onClear }) => {
    if (!file) return null;

    const isPdf = file.type === 'application/pdf';

    return (
        <div className="mt-6">
            <div className="relative rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 shadow-sm group min-h-[200px] flex items-center justify-center transition-colors">

                {isPdf ? (
                    <div className="flex flex-col items-center justify-center p-8 text-indigo-600 dark:text-indigo-400">
                        <FileText className="w-24 h-24 mb-4 stroke-[1.5]" />
                        <span className="font-medium text-gray-700 dark:text-gray-300">PDF Document Selected</span>
                    </div>
                ) : (
                    <img
                        src={previewUrl}
                        alt="Preview"
                        className="w-full max-h-80 object-contain mx-auto"
                    />
                )}

                {/* Overlay showing only on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                        onClick={onClear}
                        className="bg-white/90 backdrop-blur text-gray-900 px-4 py-2 font-medium rounded-full shadow-lg flex items-center gap-2 hover:bg-white hover:scale-105 transition-all"
                    >
                        <X className="w-4 h-4" /> Remove File
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-2 mt-3 px-1 text-sm text-gray-500 dark:text-gray-400 font-medium transition-colors">
                {isPdf ? <FileText className="w-4 h-4" /> : <ImageIcon className="w-4 h-4" />}
                <span className="truncate max-w-[200px]">{file?.name}</span>
                <span className="text-gray-400 dark:text-gray-500">• {(file?.size / 1024 / 1024).toFixed(2)} MB</span>
            </div>
        </div>
    );
};

export default ImagePreview;

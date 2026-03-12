import React, { useCallback, useState } from 'react';
import { UploadCloud } from 'lucide-react';

const UploadArea = ({ onFileSelect }) => {
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = useCallback((e) => {
        e.preventDefault();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e) => {
        e.preventDefault();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragOver(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/') || file.type === 'application/pdf') {
                onFileSelect(file);
            }
        }
    }, [onFileSelect]);

    const handleFileInput = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            onFileSelect(e.target.files[0]);
        }
    };

    return (
        <div
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all duration-200 cursor-pointer 
        ${isDragOver ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10 scale-105 shadow-lg' : 'border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-indigo-300 dark:hover:border-indigo-500'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('fileUpload').click()}
        >
            <input
                type="file"
                id="fileUpload"
                className="hidden"
                accept="image/png, image/jpeg, image/jpg, application/pdf"
                onChange={handleFileInput}
            />
            <div className={`p-4 rounded-full mb-4 ${isDragOver ? 'bg-indigo-100 dark:bg-indigo-500/20' : 'bg-white dark:bg-gray-900 shadow-sm'}`}>
                <UploadCloud className={`w-10 h-10 ${isDragOver ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-gray-500'}`} />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-1 transition-colors">
                Click or drag file to upload
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center max-w-xs transition-colors">
                Supports PNG, JPG, JPEG, and PDF. Instantly extract text using advanced OCR.
            </p>
        </div>
    );
};

export default UploadArea;

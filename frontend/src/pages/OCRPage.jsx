import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { Loader2, RefreshCw } from 'lucide-react';
import UploadArea from '../components/UploadArea';
import ImagePreview from '../components/ImagePreview';
import ResultBox from '../components/ResultBox';

const OCRPage = () => {
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileSelect = (selectedFile) => {
        setFile(selectedFile);
        setPreviewUrl(URL.createObjectURL(selectedFile));
        setResult(null);
    };

    const handleClear = () => {
        setFile(null);
        setPreviewUrl(null);
        setResult(null);
    };

    const handleExtractText = async () => {
        if (!file) {
            toast.error('Please select an image first!');
            return;
        }

        setIsProcessing(true);
        setResult(null);
        const formData = new FormData();
        formData.append('image', file);

        try {
            const response = await fetch('http://localhost:3000/api/upload', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to extract text');
            }

            setResult(data);
            toast.success('Text extracted successfully!');

        } catch (error) {
            console.error('Error extracting text:', error);
            toast.error(error.message || 'Error communicating with server');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col items-center">
            <div className="text-center mb-10">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 transition-colors">
                    Image Text Extractor
                </h1>
                <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto transition-colors">
                    Upload any image or PDF and instantly convert it into editable digital format.
                </p>
            </div>

            <div className="w-full bg-white dark:bg-gray-900 p-6 sm:p-10 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 relative transition-colors duration-200">
                <AnimatePresence mode="wait">
                    {!file ? (
                        <motion.div
                            key="upload"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                        >
                            <UploadArea onFileSelect={handleFileSelect} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="preview"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                                {/* Left Column: Preview */}
                                <div className="flex flex-col">
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2 transition-colors">Original Document</h3>
                                    <div className="-mt-6">
                                        <ImagePreview
                                            file={file}
                                            previewUrl={previewUrl}
                                            onClear={handleClear}
                                        />
                                    </div>
                                </div>

                                {/* Right Column: Actions / Results */}
                                <div className="flex flex-col min-h-[320px]">
                                    <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2 transition-colors">Extraction Status</h3>

                                    {!result && !isProcessing && (
                                        <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
                                            <p className="text-gray-500 dark:text-gray-400 mb-6 text-center px-6">
                                                Ready to extract text using advanced OCR engine.
                                            </p>
                                            <button
                                                onClick={handleExtractText}
                                                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold shadow-md hover:shadow-lg transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
                                            >
                                                <RefreshCw className="w-5 h-5" />
                                                Extract Text Now
                                            </button>
                                        </div>
                                    )}

                                    {isProcessing && (
                                        <div className="flex-1 flex flex-col items-center justify-center bg-indigo-50/50 dark:bg-indigo-500/10 rounded-xl border border-indigo-100 dark:border-indigo-500/20 transition-colors">
                                            <Loader2 className="w-10 h-10 text-indigo-600 dark:text-indigo-400 animate-spin mb-4" />
                                            <span className="text-indigo-800 dark:text-indigo-300 font-medium">Extracting text...</span>
                                            <p className="text-sm text-indigo-600/70 dark:text-indigo-400/70 mt-2">This may take a few seconds.</p>
                                        </div>
                                    )}

                                    {result && !isProcessing && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="flex-1 flex flex-col"
                                        >
                                            <ResultBox text={result.text} confidence={result.confidence} />
                                        </motion.div>
                                    )}
                                </div>
                            </div>

                            {/* Bottom Action Bar when result is present */}
                            {result && (
                                <div className="mt-8 pt-6 border-t border-gray-100 dark:border-gray-800 flex justify-center transition-colors">
                                    <button
                                        onClick={handleClear}
                                        className="px-6 py-2.5 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors"
                                    >
                                        Process Another File
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default OCRPage;

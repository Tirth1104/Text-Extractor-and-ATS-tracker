import React from 'react';
import { motion } from 'framer-motion';
import { ScanText, FileSearch, Zap, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="relative min-h-[120vh] w-full flex flex-col items-center justify-start pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden text-center">

            <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-24 w-full"
                >
                    <div className="flex items-center justify-center mb-6">
                        <span className="px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-semibold tracking-wide border border-indigo-100 dark:border-indigo-500/20 uppercase flex items-center gap-2 shadow-sm">
                            <Sparkles className="w-4 h-4" />
                            Next-Gen Analysis
                        </span>
                    </div>

                    <h1 className="text-5xl sm:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-8 transition-colors leading-tight flex flex-wrap justify-center gap-x-4 gap-y-2">
                        {[
                            { word: "Experience", delay: Math.random() * 1.5 },
                            { word: "liftoff", delay: Math.random() * 1.5 },
                            { word: "with", delay: Math.random() * 1.5 }
                        ].map((item, i) => (
                            <motion.span
                                key={i}
                                initial={{ opacity: 0, filter: "blur(8px)", y: 20 }}
                                whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: item.delay, ease: "easeOut" }}
                            >
                                {item.word}
                            </motion.span>
                        ))}

                        <motion.span
                            initial={{ opacity: 0, filter: "blur(8px)", scale: 0.8 }}
                            whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: Math.random() * 1.5, ease: "easeOut" }}
                            className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 ml-2"
                        >
                            VisionHire AI
                        </motion.span>
                    </h1>

                    <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 transition-colors font-medium">
                        Extract editable text from any image or document, and scan your resume against job requirements using our advanced AI engines.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link to="/ocr" className="w-full sm:w-auto px-10 py-4 bg-gray-900 dark:bg-white hover:bg-black dark:hover:bg-gray-100 text-white dark:text-gray-900 rounded-full font-bold shadow-xl hover:shadow-2xl transition-all flex items-center justify-center gap-2 text-lg transform hover:-translate-y-1">
                            <ScanText className="w-6 h-6" />
                            Use OCR Extractor
                        </Link>
                        <Link to="/ats" className="w-full sm:w-auto px-10 py-4 bg-white dark:bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white border-2 border-gray-200 dark:border-gray-700 rounded-full font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 text-lg transform hover:-translate-y-1">
                            <FileSearch className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                            Analyze Resume
                        </Link>
                    </div>
                </motion.div>

                {/* Adding extra space to demonstrate scroll-into-view animations */}
                <div className="h-32"></div>

                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-150px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mt-12"
                >
                    <div className="p-8 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
                        <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6">
                            <ScanText className="w-7 h-7 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 text-left transition-colors">Image Text Extraction</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-left transition-colors leading-relaxed">Upload any image and instantly extract the text using powerful Tesseract OCR technology running behind the scenes.</p>
                    </div>

                    <div className="p-8 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
                        <div className="w-14 h-14 bg-purple-50 dark:bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6">
                            <FileSearch className="w-7 h-7 text-purple-600 dark:text-purple-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 text-left transition-colors">ATS Resume Analyzer</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-left transition-colors leading-relaxed">Compare your resume against required job skills and get an instant ATS match score and improvement suggestions.</p>
                    </div>

                    <div className="p-8 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200/50 dark:border-gray-800/50 rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2">
                        <div className="w-14 h-14 bg-amber-50 dark:bg-amber-500/10 rounded-2xl flex items-center justify-center mb-6">
                            <Zap className="w-7 h-7 text-amber-500 dark:text-amber-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 text-left transition-colors">Fast AI Processing</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-left transition-colors leading-relaxed">Everything runs seamlessly via our highly optimized Node.js and Python Flask microservice architecture.</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Home;

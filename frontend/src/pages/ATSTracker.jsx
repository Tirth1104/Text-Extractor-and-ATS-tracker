import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileUp, FileText, CheckCircle2, XCircle, Lightbulb, Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import ScoreCircle from '../components/ScoreCircle';

const JOB_ROLES = [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Data Analyst",
    "Machine Learning Engineer",
    "DevOps Engineer",
    "Mobile App Developer"
];

const ATSTracker = () => {
    const [file, setFile] = useState(null);
    const [resumeText, setResumeText] = useState('');
    const [jobRole, setJobRole] = useState(JOB_ROLES[0]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile && (selectedFile.type === 'application/pdf' || selectedFile.name.endsWith('.docx'))) {
            setFile(selectedFile);
            setResumeText(''); // Clear pasted text if file uploaded
        } else {
            toast.error('Please upload a valid PDF or DOCX file.');
        }
    };

    const handleAnalyze = async () => {
        if (!file && !resumeText.trim()) {
            toast.error('Please upload a resume or paste your resume text.');
            return;
        }
        if (!jobRole) {
            toast.error('Please select a job role.');
            return;
        }

        setIsAnalyzing(true);
        setResult(null);

        try {
            const formData = new FormData();
            formData.append('job_role', jobRole);
            if (file) {
                formData.append('resume_file', file);
            } else {
                formData.append('resume_text', resumeText);
            }

            const response = await fetch('http://localhost:3000/api/ats/analyze', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Failed to analyze resume');
            }

            setResult(data);
            toast.success('Resume analyzed successfully!');
        } catch (error) {
            console.error('Error analyzing resume:', error);
            toast.error(error.message || 'Error communicating with server');
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 transition-colors duration-200">
            <div className="mb-10 text-center">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4 transition-colors">
                    ATS Resume Analyzer
                </h1>
                <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto transition-colors">
                    Compare your resume against job requirements to see how well you match the role.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

                {/* Left Panel: Inputs */}
                <div className="bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 transition-colors">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2 transition-colors">
                        <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                        1. Provide Your Resume
                    </h2>

                    {/* File Upload Area */}
                    <div
                        className={`w-full relative border-2 border-dashed rounded-xl p-6 transition-all mb-4 flex flex-col items-center justify-center text-center cursor-pointer ${file ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-500/10' : 'border-gray-300 dark:border-gray-700 hover:border-indigo-400 dark:hover:border-indigo-500 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700/80'
                            }`}
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                            onChange={handleFileChange}
                        />
                        {file ? (
                            <>
                                <FileText className="w-10 h-10 text-indigo-500 mb-3" />
                                <p className="font-medium text-indigo-900 dark:text-indigo-300">{file.name}</p>
                                <p className="text-sm text-indigo-600/70 dark:text-indigo-400/70 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB • Click to replace</p>
                            </>
                        ) : (
                            <>
                                <FileUp className="w-10 h-10 text-gray-400 dark:text-gray-500 mb-3" />
                                <p className="font-medium text-gray-700 dark:text-gray-300">Click to upload PDF or DOCX</p>
                            </>
                        )}
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-px bg-gray-200 dark:bg-gray-800 flex-1"></div>
                        <span className="text-sm text-gray-400 dark:text-gray-500 font-medium uppercase tracking-wider">OR PASTE TEXT</span>
                        <div className="h-px bg-gray-200 dark:bg-gray-800 flex-1"></div>
                    </div>

                    <textarea
                        className="w-full h-32 p-3 border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 outline-none mb-8 text-sm disabled:bg-gray-100 dark:disabled:bg-gray-900 overflow-hidden disabled:text-gray-400 dark:disabled:text-gray-600 transition-colors placeholder:text-gray-400 dark:placeholder:text-gray-500"
                        placeholder="Paste your resume content here..."
                        value={resumeText}
                        onChange={(e) => setResumeText(e.target.value)}
                        disabled={!!file}
                    />

                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2 transition-colors">
                        <Lightbulb className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                        2. Target Job Role
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Select the role you're applying for to evaluate your required skills.</p>

                    <div className="relative mb-8">
                        <select
                            value={jobRole}
                            onChange={(e) => setJobRole(e.target.value)}
                            className="w-full p-3.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 outline-none appearance-none transition-colors cursor-pointer font-medium"
                        >
                            {JOB_ROLES.map(role => (
                                <option key={role} value={role}>{role}</option>
                            ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 dark:text-gray-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>

                    <button
                        onClick={handleAnalyze}
                        disabled={isAnalyzing || (!file && !resumeText.trim()) || !jobRole}
                        className="w-full py-3.5 bg-gray-900 dark:bg-white hover:bg-black dark:hover:bg-gray-200 text-white dark:text-gray-900 rounded-xl font-semibold shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isAnalyzing ? (
                            <>
                                <Loader2 className="w-5 h-5 animate-spin" />
                                Analyzing Resume...
                            </>
                        ) : (
                            'Analyze ATS Match'
                        )}
                    </button>
                </div>

                {/* Right Panel: Results */}
                <div className="bg-white dark:bg-gray-900 p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 h-full min-h-[500px] flex flex-col transition-colors">
                    <AnimatePresence mode="wait">
                        {!result && !isAnalyzing && (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex-1 flex flex-col items-center justify-center text-center text-gray-400 dark:text-gray-500"
                            >
                                <svg className="w-24 h-24 mb-6 text-gray-200 dark:text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                                <p className="text-lg font-medium text-gray-600 dark:text-gray-400 mb-1 transition-colors">No Analysis Yet</p>
                                <p className="text-sm max-w-[250px] transition-colors">Upload a resume and enter target skills to generate your ATS report.</p>
                            </motion.div>
                        )}

                        {isAnalyzing && (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="flex-1 flex flex-col items-center justify-center text-center"
                            >
                                <Loader2 className="w-12 h-12 text-purple-600 dark:text-purple-400 animate-spin mb-4" />
                                <p className="text-lg font-medium text-purple-900 dark:text-purple-200 mb-1">Scanning Document...</p>
                                <p className="text-sm text-purple-600/70 dark:text-purple-400/70">Matching keywords against required skills.</p>
                            </motion.div>
                        )}

                        {result && !isAnalyzing && (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex flex-col h-full"
                            >
                                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 border-b border-gray-100 dark:border-gray-800 pb-8 mb-8 transition-colors">
                                    <ScoreCircle score={result.score} />
                                    <div className="flex-1 text-center sm:text-left text-gray-600 dark:text-gray-400">
                                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">Analysis Complete</h3>
                                        <p className="text-sm transition-colors">
                                            Your resume has a <strong className="text-gray-900 dark:text-white">{result.score}%</strong> match with the provided requirements.
                                            {result.score >= 80 ? ' Great job! You have a high chance of passing the ATS filter.' : ' There is room for improvement to pass the initial screening.'}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                    <div className="bg-green-50/50 dark:bg-green-900/10 p-5 rounded-2xl border border-green-100 dark:border-green-800/20 transition-colors">
                                        <h4 className="font-semibold text-green-800 dark:text-green-400 flex items-center gap-2 mb-4">
                                            <CheckCircle2 className="w-4 h-4" />
                                            Matched Skills
                                        </h4>
                                        {Object.keys(result.matched_skills || {}).length > 0 ? (
                                            <div className="space-y-4">
                                                {Object.entries(result.matched_skills).map(([category, skills]) => (
                                                    <div key={category}>
                                                        <h5 className="text-xs font-bold text-green-700/70 dark:text-green-400/70 uppercase tracking-wider mb-2">{category}</h5>
                                                        <div className="flex flex-wrap gap-2">
                                                            {skills.map((skill, i) => (
                                                                <span key={i} className="px-2.5 py-1 bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-300 text-xs font-medium rounded-md border border-green-200/50 dark:border-green-500/20">
                                                                    {skill}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-green-700/70 dark:text-green-400/70">No matching skills found.</p>
                                        )}
                                    </div>

                                    <div className="bg-red-50/50 dark:bg-red-900/10 p-5 rounded-2xl border border-red-100 dark:border-red-800/20 transition-colors">
                                        <h4 className="font-semibold text-red-800 dark:text-red-400 flex items-center gap-2 mb-4">
                                            <XCircle className="w-4 h-4" />
                                            Missing Skills
                                        </h4>
                                        {Object.keys(result.missing_skills || {}).length > 0 ? (
                                            <div className="space-y-4">
                                                {Object.entries(result.missing_skills).map(([category, skills]) => (
                                                    <div key={category}>
                                                        <h5 className="text-xs font-bold text-red-700/70 dark:text-red-400/70 uppercase tracking-wider mb-2">{category}</h5>
                                                        <div className="flex flex-wrap gap-2">
                                                            {skills.map((skill, i) => (
                                                                <span key={i} className="px-2.5 py-1 bg-red-100 dark:bg-red-500/20 text-red-700 dark:text-red-300 text-xs font-medium rounded-md border border-red-200/50 dark:border-red-500/20">
                                                                    {skill}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-sm text-red-700/70 dark:text-red-400/70">All required skills found!</p>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-amber-50/50 dark:bg-amber-900/10 p-6 rounded-2xl border border-amber-100 dark:border-amber-800/20 flex-1 transition-colors">
                                    <h4 className="font-semibold text-amber-900 dark:text-amber-400 flex items-center gap-2 mb-4">
                                        <Lightbulb className="w-5 h-5 text-amber-500 dark:text-amber-400" />
                                        Improvement Suggestions
                                    </h4>
                                    <ul className="space-y-3">
                                        {result.suggestions?.length > 0 ? (
                                            result.suggestions.map((suggestion, i) => (
                                                <li key={i} className="flex gap-3 text-sm text-amber-800/80 dark:text-amber-200/80">
                                                    <span className="text-amber-500 dark:text-amber-400 mt-0.5">•</span>
                                                    <span>{suggestion}</span>
                                                </li>
                                            ))
                                        ) : (
                                            <li className="text-sm text-amber-800/80 dark:text-amber-200/80">Your resume looks comprehensive for the requested skills!</li>
                                        )}
                                    </ul>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default ATSTracker;

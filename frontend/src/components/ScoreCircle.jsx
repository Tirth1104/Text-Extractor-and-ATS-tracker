import React from 'react';
import { motion } from 'framer-motion';

const ScoreCircle = ({ score }) => {
    // Calculate color based on score
    let strokeColor = '#ef4444'; // red-500
    let bgColor = '#fef2f2'; // red-50

    if (score >= 80) {
        strokeColor = '#22c55e'; // green-500
        bgColor = '#f0fdf4'; // green-50
    } else if (score >= 50) {
        strokeColor = '#f59e0b'; // amber-500
        bgColor = '#fffbeb'; // amber-50
    }

    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center">
            <svg width="160" height="160" className="transform -rotate-90">
                {/* Background Circle */}
                <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    stroke={bgColor}
                    strokeWidth="12"
                    fill="transparent"
                />
                {/* Progress Circle */}
                <motion.circle
                    cx="80"
                    cy="80"
                    r={radius}
                    stroke={strokeColor}
                    strokeWidth="12"
                    fill="transparent"
                    strokeLinecap="round"
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    style={{ strokeDasharray: circumference }}
                />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
                <span className="text-4xl font-extrabold text-gray-900">{score}%</span>
                <span className="text-sm font-medium text-gray-500">Match</span>
            </div>
        </div>
    );
};

export default ScoreCircle;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import OCRPage from './pages/OCRPage';
import ATSTracker from './pages/ATSTracker';
import ParticleBackground from './components/ParticleBackground';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50/30 dark:bg-gray-950 text-gray-900 dark:text-gray-100 antialiased transition-colors duration-200 relative">
        <ParticleBackground />
        
        <div className="relative z-10 w-full flex-1 flex flex-col">
          <Navbar />

          <main className="flex-1 w-full mx-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ocr" element={<OCRPage />} />
              <Route path="/ats" element={<ATSTracker />} />
            </Routes>
          </main>

          {/* Footer */}
          <footer className="mt-auto py-8 text-center text-gray-400 dark:text-gray-500 text-sm border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors duration-200">
            <p>Built with React, Node.js, and Python AI Services</p>
          </footer>
        </div>
      </div>
      <Toaster position="top-right" />
    </Router>
  );
}

export default App;

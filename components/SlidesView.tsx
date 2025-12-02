import React, { useState, useEffect } from 'react';
import { Slide } from '../types';

interface SlidesViewProps {
  slides: Slide[];
}

const SlidesView: React.FC<SlidesViewProps> = ({ slides }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentSlide = slides[currentIndex];

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') handleNext();
    if (e.key === 'ArrowLeft') handlePrev();
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]); // Re-bind with current index state

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6 flex justify-between items-center px-2">
        <h2 className="text-2xl font-bold text-gray-800">Presentation Slides</h2>
        <span className="text-gray-500 font-medium bg-white px-4 py-1 rounded-full shadow-sm border border-gray-200">
          Slide {currentIndex + 1} of {slides.length}
        </span>
      </div>

      {/* Slide Container - 16:9 Aspect Ratio */}
      <div className="relative w-full pb-[56.25%] bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden mb-8">
        <div className="absolute inset-0 flex flex-col p-8 md:p-12">
          
          {/* Header */}
          <div className="border-b-2 border-orange-100 pb-6 mb-8">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              {currentSlide.title}
            </h3>
          </div>

          {/* Body */}
          <div className="flex-grow">
            <ul className="space-y-4">
              {currentSlide.content.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3 text-lg md:text-xl text-gray-700">
                  <span className="mt-2.5 w-2 h-2 rounded-full bg-orange-500 flex-shrink-0"></span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer */}
          <div className="mt-auto pt-8 flex justify-end items-end text-gray-300 text-sm font-medium uppercase tracking-widest">
            <span>{currentIndex + 1}</span>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-center gap-4">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-sm ${
            currentIndex === 0 
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
              : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600 hover:shadow-md border border-gray-200'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Previous Slide
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex === slides.length - 1}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-sm ${
            currentIndex === slides.length - 1
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
              : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600 hover:shadow-md border border-gray-200'
          }`}
        >
          Next Slide
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </button>
      </div>
      
      <p className="text-center text-gray-400 text-sm mt-4">
        Use Left/Right arrow keys to navigate
      </p>
    </div>
  );
};

export default SlidesView;
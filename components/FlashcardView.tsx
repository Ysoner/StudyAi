import React, { useState } from 'react';
import { Flashcard } from '../types';

interface FlashcardViewProps {
  cards: Flashcard[];
}

const FlashcardView: React.FC<FlashcardViewProps> = ({ cards }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = cards[currentIndex];

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex < cards.length - 1) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev + 1), 150);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setIsFlipped(false);
      setTimeout(() => setCurrentIndex(prev => prev - 1), 150);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6 flex justify-between items-center px-4">
        <h2 className="text-2xl font-bold text-gray-800">Flashcards</h2>
        <span className="text-gray-500 font-medium bg-white px-4 py-1 rounded-full shadow-sm border">
          {currentIndex + 1} / {cards.length}
        </span>
      </div>

      <div className="perspective-[1000px] h-[400px] w-full cursor-pointer group" onClick={handleFlip}>
        <div className={`relative w-full h-full duration-500 transition-all [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
          
          {/* Front Face */}
          <div className="absolute inset-0 w-full h-full bg-white rounded-3xl shadow-lg border border-gray-200 p-10 flex flex-col items-center justify-center text-center [backface-visibility:hidden]">
            <div className="mb-6 text-indigo-100">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
               </svg>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
              {currentCard.front}
            </h3>
            <p className="absolute bottom-8 text-sm text-gray-400 font-medium uppercase tracking-wider">Tap to flip</p>
          </div>

          {/* Back Face */}
          <div className="absolute inset-0 w-full h-full bg-indigo-600 rounded-3xl shadow-xl p-10 flex flex-col items-center justify-center text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <div className="mb-6 text-indigo-400/50">
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.854 1.591-2.106a24 24 0 015.816-.771 2.4 2.4 0 012.336 2.379V19.5c0 1.035-.84 1.875-1.875 1.875A8.25 8.25 0 0114.25 18zM12 21.75c-1.035 0-1.875-.84-1.875-1.875V19.2c0-.983.658-1.854 1.591-2.106a24 24 0 015.816-.771 2.4 2.4 0 012.336 2.379" />
               </svg>
            </div>
            <p className="text-xl md:text-2xl font-medium text-white leading-relaxed">
              {currentCard.back}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-center gap-6">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className={`p-4 rounded-full border-2 transition-all ${
            currentIndex === 0 
              ? 'border-gray-200 text-gray-300 cursor-not-allowed' 
              : 'border-indigo-100 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 shadow-sm'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          onClick={handleNext}
          disabled={currentIndex === cards.length - 1}
          className={`p-4 rounded-full border-2 transition-all ${
            currentIndex === cards.length - 1
              ? 'border-gray-200 text-gray-300 cursor-not-allowed' 
              : 'border-indigo-100 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-200 shadow-sm'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default FlashcardView;
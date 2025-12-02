import React, { useState } from 'react';
import { QuizData, QuizQuestion } from '../types';

interface QuizViewProps {
  quizData: QuizData;
  onReset: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ quizData, onReset }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const currentQuestion: QuizQuestion = quizData.questions[currentQuestionIndex];
  const totalQuestions = quizData.questions.length;

  const handleOptionSelect = (index: number) => {
    if (isAnswerChecked) return;
    setSelectedOption(index);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null) return;
    
    setIsAnswerChecked(true);
    if (selectedOption === currentQuestion.correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerChecked(false);
    } else {
      setShowResults(true);
    }
  };

  if (showResults) {
    const percentage = Math.round((score / totalQuestions) * 100);
    let feedback = "";
    if (percentage === 100) feedback = "Perfect Score! 🏆";
    else if (percentage >= 80) feedback = "Excellent job! 🌟";
    else if (percentage >= 60) feedback = "Good effort! 👍";
    else feedback = "Keep practicing! 📚";

    return (
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-12 text-center max-w-2xl mx-auto mt-8 animate-fade-in">
        <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
           {percentage >= 80 ? '🎉' : '📊'}
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Quiz Complete</h2>
        <p className="text-xl text-indigo-600 font-semibold mb-6">{quizData.title}</p>
        
        <div className="text-6xl font-extrabold text-gray-900 mb-4">
          {percentage}%
        </div>
        <p className="text-gray-500 mb-8 text-lg">
          You answered {score} out of {totalQuestions} correctly. <br/>
          <span className="font-medium text-indigo-600 mt-2 block">{feedback}</span>
        </p>

        <button 
          onClick={onReset}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1"
        >
          Upload New PDF
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden max-w-4xl mx-auto">
       <div className="bg-gradient-to-r from-purple-600 to-pink-500 px-8 py-6 flex justify-between items-center text-white">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0120.25 6v12A2.25 2.25 0 0118 20.25H6A2.25 2.25 0 013.75 18V6A2.25 2.25 0 016 3.75h1.5m9 0h-9" />
          </svg>
          {quizData.title || "Quiz"}
        </h2>
        <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
          {currentQuestionIndex + 1} / {totalQuestions}
        </span>
      </div>

      <div className="p-8 md:p-10">
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 leading-snug">
            {currentQuestion.question}
          </h3>
        </div>

        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => {
            let optionClass = "border-2 border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-gray-700";
            
            if (isAnswerChecked) {
              if (idx === currentQuestion.correctAnswerIndex) {
                optionClass = "border-green-500 bg-green-50 text-green-800";
              } else if (idx === selectedOption && selectedOption !== currentQuestion.correctAnswerIndex) {
                optionClass = "border-red-500 bg-red-50 text-red-800 opacity-60";
              } else {
                optionClass = "border-gray-100 bg-gray-50 text-gray-400 opacity-50";
              }
            } else if (selectedOption === idx) {
              optionClass = "border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm";
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                disabled={isAnswerChecked}
                className={`w-full text-left p-5 rounded-xl transition-all duration-200 text-lg font-medium flex items-center gap-4 ${optionClass}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 flex-shrink-0
                   ${isAnswerChecked && idx === currentQuestion.correctAnswerIndex ? 'border-green-500 bg-green-500 text-white' : 
                     isAnswerChecked && idx === selectedOption && idx !== currentQuestion.correctAnswerIndex ? 'border-red-500 bg-red-500 text-white' :
                     selectedOption === idx ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-gray-300 text-gray-500'
                   }`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                {option}
              </button>
            );
          })}
        </div>

        {isAnswerChecked && (
          <div className="mt-8 p-6 bg-blue-50 rounded-xl border border-blue-100 animate-fade-in">
            <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd" />
              </svg>
              Explanation
            </h4>
            <p className="text-blue-800">{currentQuestion.explanation}</p>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          {!isAnswerChecked ? (
            <button
              onClick={handleCheckAnswer}
              disabled={selectedOption === null}
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all transform 
                ${selectedOption !== null 
                  ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg hover:-translate-y-1' 
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="px-8 py-3 rounded-xl font-bold text-lg bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg transition-all transform hover:-translate-y-1 flex items-center gap-2"
            >
              {currentQuestionIndex < totalQuestions - 1 ? 'Next Question' : 'View Results'}
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizView;

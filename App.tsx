import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import SummaryView from './components/SummaryView';
import QuizView from './components/QuizView';
import FlashcardView from './components/FlashcardView';
import KeyPointsView from './components/KeyPointsView';
import SlidesView from './components/SlidesView';
import { processPdf } from './services/geminiService';
import { AppState, QuizData, Flashcard, KeyPoint, Slide, Tab } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.SUMMARY);
  
  const [summary, setSummary] = useState<string>('');
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [keyPoints, setKeyPoints] = useState<KeyPoint[]>([]);
  const [slides, setSlides] = useState<Slide[]>([]);
  
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');

  const handleFileSelect = async (file: File) => {
    setAppState(AppState.PROCESSING);
    setFileName(file.name);
    try {
      const result = await processPdf(file);
      setSummary(result.summary);
      setQuizData(result.quiz);
      setFlashcards(result.flashcards);
      setKeyPoints(result.keyPoints);
      setSlides(result.slides);
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
      setErrorMsg("Failed to process the PDF. Please ensure the file is valid and try again.");
    }
  };

  const handleReset = () => {
    setAppState(AppState.UPLOAD);
    setSummary('');
    setQuizData(null);
    setFlashcards([]);
    setKeyPoints([]);
    setSlides([]);
    setActiveTab(Tab.SUMMARY);
    setFileName('');
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.SUMMARY:
        return <SummaryView summary={summary} />;
      case Tab.KEYPOINTS:
        return <KeyPointsView keyPoints={keyPoints} />;
      case Tab.FLASHCARDS:
        return <FlashcardView cards={flashcards} />;
      case Tab.SLIDES:
        return <SlidesView slides={slides} />;
      case Tab.QUIZ:
        return quizData ? <QuizView quizData={quizData} onReset={handleReset} /> : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-indigo-100 selection:text-indigo-800">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 bg-opacity-90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2" onClick={handleReset} style={{cursor: 'pointer'}}>
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">PDF Intellect</h1>
          </div>
          {appState === AppState.RESULT && (
            <button 
              onClick={handleReset}
              className="text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors"
            >
              Upload New
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Upload State */}
        {appState === AppState.UPLOAD && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in-up">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4 sm:text-5xl">
                Learn faster from your <span className="text-indigo-600">documents</span>.
              </h2>
              <p className="text-xl text-gray-500">
                Upload any PDF. Get an instant summary, key points, flashcards, slides, and a quiz.
              </p>
            </div>
            <FileUpload onFileSelect={handleFileSelect} />
            
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 w-full max-w-7xl opacity-80">
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900">Summary</h3>
                  <p className="text-xs text-gray-500 mt-2">Concise overviews.</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12M3.75 6.75h.007v.008H3.75V6.75zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM3.75 12h.007v.008H3.75V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm-.375 5.25h.007v.008H3.75v-.008zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900">Key Points</h3>
                  <p className="text-xs text-gray-500 mt-2">Crucial takeaways.</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-4">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                       <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 8.25V6a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 6v8.25A2.25 2.25 0 006 16.5h2.25m8.25-8.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-7.5A2.25 2.25 0 018.25 18v-1.5m8.25-8.25h-6a2.25 2.25 0 00-2.25 2.25v6" />
                     </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900">Flashcards</h3>
                  <p className="text-xs text-gray-500 mt-2">Memorize terms.</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900">Slides</h3>
                  <p className="text-xs text-gray-500 mt-2">Presentation ready.</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900">Quiz</h3>
                  <p className="text-xs text-gray-500 mt-2">Test knowledge.</p>
               </div>
            </div>
          </div>
        )}

        {/* Processing State */}
        {appState === AppState.PROCESSING && (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="relative w-24 h-24 mb-8">
              <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Analyzing Document</h3>
            <p className="text-gray-500 animate-pulse text-center">
              Generating summary, quiz, flashcards, key points, and slides...<br/>
              This might take a moment.
            </p>
          </div>
        )}

        {/* Error State */}
        {appState === AppState.ERROR && (
          <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <div className="bg-red-50 p-6 rounded-full mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-red-500">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Something went wrong</h3>
            <p className="text-gray-500 mb-8 max-w-md text-center">{errorMsg}</p>
            <button 
              onClick={handleReset}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Result State */}
        {appState === AppState.RESULT && (
          <div className="animate-fade-in-up">
            <div className="mb-8 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{fileName}</h2>
                <p className="text-gray-500 text-sm">Processed successfully</p>
              </div>
              
              <div className="bg-white p-1 rounded-xl border border-gray-200 inline-flex shadow-sm overflow-x-auto max-w-full scrollbar-hide">
                <div className="flex space-x-1 min-w-max p-1">
                  <button
                    onClick={() => setActiveTab(Tab.SUMMARY)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === Tab.SUMMARY
                        ? 'bg-indigo-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Summary
                  </button>
                  <button
                    onClick={() => setActiveTab(Tab.KEYPOINTS)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === Tab.KEYPOINTS
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Key Points
                  </button>
                  <button
                    onClick={() => setActiveTab(Tab.FLASHCARDS)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === Tab.FLASHCARDS
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Flashcards
                  </button>
                  <button
                    onClick={() => setActiveTab(Tab.SLIDES)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === Tab.SLIDES
                        ? 'bg-orange-600 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Slides
                  </button>
                  <button
                    onClick={() => setActiveTab(Tab.QUIZ)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === Tab.QUIZ
                        ? 'bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    Take Quiz
                  </button>
                </div>
              </div>
            </div>

            <div className="transition-all duration-300">
              {renderContent()}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
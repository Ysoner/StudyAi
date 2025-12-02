import React from 'react';

interface SummaryViewProps {
  summary: string;
}

const SummaryView: React.FC<SummaryViewProps> = ({ summary }) => {
  // Simple markdown parser for basic formatting
  // In a real production app, use react-markdown
  const renderContent = (text: string) => {
    return text.split('\n').map((line, index) => {
      // Headers
      if (line.startsWith('### ')) return <h3 key={index} className="text-xl font-bold text-gray-800 mt-6 mb-3">{line.replace('### ', '')}</h3>;
      if (line.startsWith('## ')) return <h2 key={index} className="text-2xl font-bold text-indigo-700 mt-8 mb-4 border-b pb-2">{line.replace('## ', '')}</h2>;
      if (line.startsWith('# ')) return <h1 key={index} className="text-3xl font-extrabold text-gray-900 mt-2 mb-6">{line.replace('# ', '')}</h1>;
      
      // Bullet points
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        return (
          <li key={index} className="ml-4 mb-2 text-gray-700 leading-relaxed list-disc pl-2">
            {formatBold(line.replace(/^(- |\* )/, ''))}
          </li>
        );
      }
      
      // Empty lines
      if (line.trim() === '') return <div key={index} className="h-4"></div>;
      
      // Paragraphs
      return <p key={index} className="mb-3 text-gray-700 leading-relaxed text-lg">{formatBold(line)}</p>;
    });
  };

  const formatBold = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-gray-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-6">
        <h2 className="text-2xl font-bold text-white flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
          </svg>
          Document Summary
        </h2>
      </div>
      <div className="p-8 md:p-10 bg-white">
        <article className="prose prose-indigo max-w-none">
          {renderContent(summary)}
        </article>
      </div>
    </div>
  );
};

export default SummaryView;

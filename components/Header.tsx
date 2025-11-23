import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-8 flex items-center justify-between border-b border-gray-800 bg-gray-900/50 backdrop-blur-md sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-tennis flex items-center justify-center shadow-[0_0_15px_rgba(204,255,0,0.3)]">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">BioMech <span className="text-tennis">AI</span></h1>
          <p className="text-xs text-gray-400 font-mono">精英运动表现分析</p>
        </div>
      </div>
      <div className="hidden md:flex gap-4">
        <span className="px-3 py-1 rounded-full bg-gray-800 text-xs text-gray-300 border border-gray-700">Gemini 2.5 Flash</span>
        <span className="px-3 py-1 rounded-full bg-gray-800 text-xs text-gray-300 border border-gray-700">生物力学引擎</span>
      </div>
    </header>
  );
};
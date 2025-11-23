import React, { useMemo } from 'react';

interface AnalysisDisplayProps {
  markdown: string;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ markdown }) => {
  // Simple parser to split the markdown into sections for better UI presentation
  const sections = useMemo(() => {
    const parts = {
      diagnosis: '',
      comparison: '',
      plan: ''
    };

    const lines = markdown.split('\n');
    let currentSection = '';

    lines.forEach(line => {
      // Support both Chinese and English headers
      const lowerLine = line.toLowerCase();
      if (line.includes('# 诊断') || lowerLine.includes('# diagnosis')) {
        currentSection = 'diagnosis';
      } else if (line.includes('# 对比') || lowerLine.includes('# comparison')) {
        currentSection = 'comparison';
      } else if (line.includes('# 方案') || lowerLine.includes('# training plan')) {
        currentSection = 'plan';
      } else {
        if (currentSection === 'diagnosis') parts.diagnosis += line + '\n';
        if (currentSection === 'comparison') parts.comparison += line + '\n';
        if (currentSection === 'plan') parts.plan += line + '\n';
      }
    });

    // Fallback if formatting was loose
    if (!parts.diagnosis && !parts.comparison && !parts.plan) {
      parts.diagnosis = markdown;
    }

    return parts;
  }, [markdown]);

  const renderContent = (text: string) => {
    // Basic formatting: Bold and Bullet points
    return text.split('\n').map((line, idx) => {
      if (line.trim().startsWith('- **')) {
        const parts = line.split('**:');
        return (
            <li key={idx} className="mb-2 text-gray-300">
              <span className="font-bold text-tennis">{parts[0].replace('- **', '')}</span>
              {parts[1] && <span className="text-gray-300">:{parts[1]}</span>}
            </li>
        );
      }
      if (line.trim().startsWith('-')) {
        return <li key={idx} className="mb-1 text-gray-300 ml-4 list-disc">{line.replace('-', '')}</li>;
      }
      if (line.trim().startsWith('**')) {
         return <p key={idx} className="font-bold text-white mt-4 mb-2">{line.replace(/\*\*/g, '')}</p>;
      }
      if (line.trim() === '') return <br key={idx} />;
      return <p key={idx} className="text-gray-300 mb-1">{line}</p>;
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full animate-fade-in">
      
      {/* Diagnosis Section */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-800">
          <div className="w-8 h-8 rounded bg-red-500/10 flex items-center justify-center text-red-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          </div>
          <h2 className="text-xl font-bold text-white">生物力学诊断 (Diagnosis)</h2>
        </div>
        <div className="text-sm leading-relaxed">
          {renderContent(sections.diagnosis)}
        </div>
      </div>

      {/* Comparison Section */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg">
         <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-800">
          <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          </div>
          <h2 className="text-xl font-bold text-white">职业动作对比 (Comparison)</h2>
        </div>
        <div className="text-sm leading-relaxed">
          {renderContent(sections.comparison)}
        </div>
      </div>

      {/* Plan Section - Full Width */}
      <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-tennis/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
         <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-800">
          <div className="w-8 h-8 rounded bg-tennis/10 flex items-center justify-center text-tennis">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <h2 className="text-xl font-bold text-white">4 周纠正训练计划 (Training Plan)</h2>
        </div>
        <div className="bg-gray-950/50 rounded-lg p-4 font-mono text-sm text-gray-300">
          {renderContent(sections.plan)}
        </div>
      </div>

    </div>
  );
};
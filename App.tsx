import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { UploadZone } from './components/UploadZone';
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { analyzeVideo } from './services/geminiService';
import { AnalysisStatus, UploadState } from './types';

export default function App() {
  const [uploadState, setUploadState] = useState<UploadState>({ file: null, previewUrl: null });
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Clean up object URL to prevent memory leaks
  useEffect(() => {
    return () => {
      if (uploadState.previewUrl) {
        URL.revokeObjectURL(uploadState.previewUrl);
      }
    };
  }, [uploadState.previewUrl]);

  const handleFileSelect = (file: File) => {
    const url = URL.createObjectURL(file);
    setUploadState({ file, previewUrl: url });
    setStatus(AnalysisStatus.IDLE);
    setResult(null);
    setErrorMsg(null);
  };

  const handleAnalyze = async () => {
    if (!uploadState.file) return;

    setStatus(AnalysisStatus.PROCESSING);
    setErrorMsg(null);

    try {
      // Prompt updated to Chinese request
      const analysisText = await analyzeVideo(uploadState.file, "请逐帧诊断这个动作，并与职业选手对比，最后给出训练计划。");
      setResult(analysisText);
      setStatus(AnalysisStatus.COMPLETED);
    } catch (err: any) {
      setStatus(AnalysisStatus.ERROR);
      setErrorMsg(err.message || "发生了意外错误。");
    }
  };

  const handleReset = () => {
    setUploadState({ file: null, previewUrl: null });
    setStatus(AnalysisStatus.IDLE);
    setResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col font-sans">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-6xl">
        
        {/* Intro / Empty State */}
        {!uploadState.file && (
          <div className="mb-12 text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              掌握您的 <span className="text-transparent bg-clip-text bg-gradient-to-r from-tennis to-emerald-400">运动机制</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
              上传您的挥拍、发球或投掷动作。我们的 AI 将逐帧分析您的生物力学，并制定专业的纠正计划。
            </p>
            <div className="max-w-xl mx-auto">
              <UploadZone onFileSelect={handleFileSelect} isLoading={false} />
            </div>
          </div>
        )}

        {/* Video Preview & Actions */}
        {uploadState.file && (
          <div className="grid grid-cols-1 gap-8 mb-12">
             <div className="flex flex-col items-center w-full">
                <div className="relative w-full max-w-2xl rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 shadow-2xl">
                  {status === AnalysisStatus.PROCESSING && (
                    <div className="absolute inset-0 z-20 bg-gray-900/80 backdrop-blur-sm flex flex-col items-center justify-center">
                       <div className="w-16 h-16 border-4 border-tennis border-t-transparent rounded-full animate-spin mb-4"></div>
                       <p className="text-tennis font-mono text-lg animate-pulse">正在分析生物力学...</p>
                       <p className="text-gray-500 text-sm mt-2">检查动力链与身体姿态</p>
                    </div>
                  )}
                  
                  <video 
                    src={uploadState.previewUrl!} 
                    controls 
                    className="w-full h-auto max-h-[500px] object-contain bg-black"
                  />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                     <p className="text-white text-sm font-medium">{uploadState.file.name}</p>
                  </div>
                </div>

                <div className="mt-6 flex gap-4">
                  {status === AnalysisStatus.IDLE && (
                     <button 
                       onClick={handleAnalyze}
                       className="px-8 py-3 bg-tennis hover:bg-tennis-dim text-gray-900 font-bold rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(204,255,0,0.4)] flex items-center gap-2"
                     >
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                         <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                       </svg>
                       开始分析
                     </button>
                  )}
                  
                   <button 
                     onClick={handleReset}
                     disabled={status === AnalysisStatus.PROCESSING}
                     className="px-6 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-gray-700"
                   >
                     重新上传
                   </button>
                </div>
             </div>
          </div>
        )}

        {/* Error State */}
        {status === AnalysisStatus.ERROR && (
           <div className="max-w-2xl mx-auto p-4 bg-red-900/20 border border-red-800 rounded-lg text-red-200 text-center mb-8">
             <p className="font-bold">分析失败</p>
             <p className="text-sm opacity-80">{errorMsg}</p>
           </div>
        )}

        {/* Results */}
        {status === AnalysisStatus.COMPLETED && result && (
          <div className="w-full">
            <AnalysisDisplay markdown={result} />
          </div>
        )}

      </main>
    </div>
  );
}
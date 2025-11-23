import React, { useRef, useState } from 'react';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFileSelect, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndPassFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndPassFile(e.target.files[0]);
    }
  };

  const validateAndPassFile = (file: File) => {
    if (isLoading) return;
    
    // Simple validation (can be expanded)
    if (!file.type.startsWith('video/')) {
      alert("请上传有效的视频文件。");
      return;
    }
    
    // Size check (20MB limit for demo robustness with base64)
    if (file.size > 20 * 1024 * 1024) {
      alert("文件过大。请使用 20MB 以下的视频片段。");
      return;
    }

    onFileSelect(file);
  };

  return (
    <div
      className={`relative group cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 h-64 flex flex-col items-center justify-center overflow-hidden
        ${isDragging 
          ? 'border-tennis bg-tennis/5 scale-[1.01]' 
          : 'border-gray-700 bg-gray-800/30 hover:bg-gray-800/50 hover:border-gray-500'
        }
        ${isLoading ? 'opacity-50 pointer-events-none' : ''}
      `}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="video/*"
        onChange={handleFileInput}
      />

      <div className="z-10 flex flex-col items-center text-center p-6">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors ${isDragging ? 'bg-tennis text-gray-900' : 'bg-gray-700 text-gray-400 group-hover:bg-gray-600'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">上传动作视频</h3>
        <p className="text-sm text-gray-400 max-w-xs">
          拖放您的网球发球、高尔夫挥杆或投球视频到此处。
          <br />
          <span className="text-gray-500 text-xs mt-2 block">(最大 20MB, 推荐 MP4/MOV)</span>
        </p>
      </div>
    </div>
  );
};
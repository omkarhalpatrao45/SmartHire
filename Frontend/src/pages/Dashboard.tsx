import { useState, useRef, useCallback, type DragEvent } from 'react';
import type { RoleType } from '../App';

interface DashboardProps {
  roleType: RoleType;
  onRoleChange: (type: RoleType) => void;
  onGoToResults: () => void;
}

interface UploadedFile {
  id: string;
  name: string;
  status: 'pending' | 'parsed' | 'error';
  size: string;
}

export default function Dashboard({ roleType, onRoleChange, onGoToResults }: DashboardProps) {
  const [jobDescription, setJobDescription] = useState('');
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = e.dataTransfer.files;
    addFiles(droppedFiles);
  }, []);

  const addFiles = (fileList: FileList | null) => {
    if (!fileList) return;
    const newFiles: UploadedFile[] = Array.from(fileList).map((file) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      status: 'pending',
      size: formatFileSize(file.size),
    }));
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const runRanking = () => {
    setIsRunning(true);
    setProgress(0);
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      setProgress(step * 33);
      if (step >= 3) {
        clearInterval(interval);
        setIsRunning(false);
        setProgress(0);
        onGoToResults();
      }
    }, 800);
  };

  const getStatusBadge = (status: UploadedFile['status']) => {
    switch (status) {
      case 'parsed':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            Parsed
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
            <svg className="animate-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
            </svg>
            Pending
          </span>
        );
      case 'error':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
            Error
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Role Type Toggle */}
      <div className="bg-white rounded-lg border border-slate-200 p-5">
        <h3 className="text-sm font-medium text-slate-700 mb-3">Job Role Type</h3>
        <div className="flex gap-3">
          <button
            onClick={() => onRoleChange('experienced')}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border text-sm font-medium transition-colors ${
              roleType === 'experienced'
                ? 'border-slate-800 bg-slate-800 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            Experienced Role
          </button>
          <button
            onClick={() => onRoleChange('fresher')}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border text-sm font-medium transition-colors ${
              roleType === 'fresher'
                ? 'border-slate-800 bg-slate-800 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            Fresher Role
          </button>
        </div>
      </div>

      {/* Job Description Card */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="mb-4">
          <h3 className="text-base font-medium text-slate-800">Job Description</h3>
          <p className="text-sm text-slate-500 mt-0.5">Paste the job description below</p>
        </div>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Describe the role, required skills, and qualifications..."
          className="w-full h-32 px-4 py-3 rounded-md border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 resize-none"
        />
        <div className="flex items-center justify-end mt-2">
          <span className="text-xs text-slate-400">{jobDescription.length} characters</span>
        </div>
      </div>

      {/* Resume Upload Card */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="mb-4">
          <h3 className="text-base font-medium text-slate-800">Upload Resumes</h3>
          <p className="text-sm text-slate-500 mt-0.5">Drag and drop or click to upload</p>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
            isDragging
              ? 'border-slate-400 bg-slate-50'
              : 'border-slate-300 bg-white hover:border-slate-400'
          }`}
        >
          <p className="text-sm font-medium text-slate-700">Drop resumes here or click to browse</p>
          <p className="text-xs text-slate-400 mt-1">PDF, DOCX up to 10MB</p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>

        {/* File List */}
        {files.length > 0 && (
          <div className="mt-4 space-y-1">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between px-3 py-2.5 bg-slate-50 rounded-md"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-slate-300" />
                  <div>
                    <p className="text-sm text-slate-700">{file.name}</p>
                    <p className="text-xs text-slate-400">{file.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusBadge(file.status)}
                  <button
                    onClick={(e) => { e.stopPropagation(); removeFile(file.id); }}
                    className="p-1 text-slate-400 hover:text-slate-600"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action & Progress */}
      <div className="flex flex-col items-center gap-4">
        {isRunning && (
          <div className="w-full max-w-md animate-fade-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">
                {progress < 34 ? 'Parsing resumes...' : progress < 67 ? 'Matching skills...' : 'Ranking candidates...'}
              </span>
              <span className="text-sm text-slate-500">{progress}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-slate-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-center gap-6 mt-3">
              {['Parsing', 'Matching', 'Ranking'].map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium ${
                    progress > i * 33
                      ? 'bg-slate-700 text-white'
                      : 'bg-slate-200 text-slate-400'
                  }`}>
                    {progress > i * 33 ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </div>
                  <span className={`text-xs font-medium ${
                    progress > i * 33 ? 'text-slate-700' : 'text-slate-400'
                  }`}>
                    {step}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
        <button
          onClick={runRanking}
          disabled={isRunning || files.length === 0 || !jobDescription.trim()}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-slate-800 text-white text-sm font-medium hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          {isRunning ? (
            <>
              <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
              </svg>
              Processing...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
              Run AI Ranking
            </>
          )}
        </button>
      </div>
    </div>
  );
}


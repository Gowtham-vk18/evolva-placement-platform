import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  RefreshCw, 
  ArrowRight,
  FileCheck
} from 'lucide-react';

const MAX_FILE_SIZE_MB = 5;

const UploadCard = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploaded, setIsUploaded] = useState(false);
  const [uploadDate, setUploadDate] = useState('');

  // Validate file type and size
  const validateFile = (selectedFile) => {
    setError('');
    if (!selectedFile) return false;

    const validExtensions = ['pdf', 'docx'];
    const fileExt = selectedFile.name.split('.').pop().toLowerCase();

    if (!validExtensions.includes(fileExt)) {
      setError('Invalid file format. Please upload a PDF or DOCX file.');
      return false;
    }

    const fileSizeMB = selectedFile.size / (1024 * 1024);
    if (fileSizeMB > MAX_FILE_SIZE_MB) {
      setError(`File size exceeds limit (${MAX_FILE_SIZE_MB}MB). Please choose a smaller file.`);
      return false;
    }

    return true;
  };

  // Simulate upload progress
  const startUploadSimulation = (validFile) => {
    setFile(validFile);
    setIsUploading(true);
    setUploadProgress(0);
    setIsUploaded(false);

    let current = 0;
    const interval = setInterval(() => {
      current += 25;
      setUploadProgress(current);

      if (current >= 100) {
        clearInterval(interval);
        setIsUploading(false);
        setIsUploaded(true);
        setUploadDate(new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
      }
    }, 300);
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (validateFile(selectedFile)) {
      startUploadSimulation(selectedFile);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (validateFile(droppedFile)) {
      startUploadSimulation(droppedFile);
    }
  };

  const handleRemove = () => {
    setFile(null);
    setIsUploading(false);
    setIsUploaded(false);
    setUploadProgress(0);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleReplace = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleAnalyze = () => {
    navigate('/resume-analyzer/results');
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 KB';
    const kb = bytes / 1024;
    if (kb < 1024) return `${kb.toFixed(1)} KB`;
    return `${(kb / 1024).toFixed(2)} MB`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between font-sans select-none"
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="hidden"
      />

      {/* Header Info */}
      <div className="mb-4">
        <h2 className="font-heading font-extrabold text-lg sm:text-xl text-slate-800 dark:text-white tracking-tight mb-1">
          Upload Your Resume
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
          Upload your latest CV in PDF or DOCX format for instant ATS scoring & alignment analysis.
        </p>
      </div>

      {/* Drag & Drop Upload Zone */}
      {!file && (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${
            isDragging
              ? 'border-primary bg-primary/5 dark:bg-primary/10 scale-[1.01]'
              : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 hover:bg-slate-100/50 dark:hover:bg-slate-800/50'
          }`}
        >
          <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 shadow-sm">
            <UploadCloud className="h-8 w-8 stroke-[1.8]" />
          </div>

          <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 mb-1">
            Drag & Drop your resume here
          </h3>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mb-5">
            Supports PDF and DOCX formats (Max size: {MAX_FILE_SIZE_MB}MB)
          </p>

          <button
            type="button"
            className="py-2.5 px-6 rounded-2xl bg-primary hover:bg-primary/90 text-white text-xs font-extrabold shadow-md shadow-primary/15 hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Choose Resume File
          </button>
        </div>
      )}

      {/* Uploading Progress State */}
      {isUploading && (
        <div className="border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 bg-slate-50/50 dark:bg-slate-800/20 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              <FileText className="h-5 w-5 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-extrabold text-slate-800 dark:text-slate-200 truncate">
                {file?.name}
              </h4>
              <p className="text-[11px] font-semibold text-slate-400">
                {formatFileSize(file?.size)} • Uploading file...
              </p>
            </div>
            <span className="text-xs font-extrabold text-primary">
              {uploadProgress}%
            </span>
          </div>

          {/* Animated Progress Rail */}
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${uploadProgress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      )}

      {/* Upload Complete Success State */}
      {isUploaded && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="border border-emerald-200/80 dark:border-emerald-900/40 rounded-3xl p-6 sm:p-8 bg-emerald-50/40 dark:bg-emerald-950/20 flex flex-col gap-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 flex-shrink-0">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-extrabold text-emerald-600 dark:text-emerald-400 tracking-wider">
                  Resume Uploaded Successfully
                </span>
                <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-100 truncate max-w-[220px] sm:max-w-md">
                  {file?.name}
                </h4>
                <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5">
                  Uploaded on {uploadDate} • {formatFileSize(file?.size)}
                </span>
              </div>
            </div>

            {/* Remove / Replace Action Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleReplace}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                title="Replace Resume"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
              <button
                onClick={handleRemove}
                className="p-2 rounded-xl text-rose-500 hover:text-rose-700 hover:bg-rose-100/50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                title="Remove Resume"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Action CTA */}
          <button
            onClick={handleAnalyze}
            className="w-full py-3 px-6 rounded-2xl bg-primary hover:bg-primary/90 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-lg shadow-primary/15 hover:shadow-primary/25 hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer"
          >
            <span>Analyze Resume</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      )}

      {/* Validation Error Alert */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-900/40 text-rose-600 dark:text-rose-400 flex items-center gap-2.5 text-xs font-bold"
        >
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{error}</span>
        </motion.div>
      )}
    </motion.div>
  );
};

export default UploadCard;

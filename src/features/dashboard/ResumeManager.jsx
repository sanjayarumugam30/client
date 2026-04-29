import { useState } from 'react';
import { 
  FileText, 
  Upload, 
  Download, 
  Trash2, 
  RefreshCcw, 
  CheckCircle2,
  AlertCircle,
  Eye
} from 'lucide-react';
import { motion } from 'framer-motion';

const ResumeManager = () => {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState('2 days ago');

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setFile({ name: 'Sanjay_Kumar_Resume.pdf', size: '1.2 MB' });
      setLastUpdated('Just now');
    }, 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Resume Manager</h1>
        <p className="text-slate-500">Upload and manage your professional resume for recruiters.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Active Resume */}
          <div className="card p-8">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" /> Active Resume
            </h3>
            
            {file ? (
              <div className="flex flex-col md:flex-row md:items-center gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0">
                  <FileText className="w-8 h-8 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-900">{file.name}</h4>
                  <p className="text-sm text-slate-500">{file.size} • Last updated {lastUpdated}</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-primary-600 transition-all shadow-sm">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-primary-600 transition-all shadow-sm">
                    <Download className="w-5 h-5" />
                  </button>
                  <button className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-red-600 transition-all shadow-sm">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 px-6 border-2 border-dashed border-slate-200 rounded-2xl text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <FileText className="w-8 h-8 text-slate-300" />
                </div>
                <h4 className="font-bold text-slate-900 mb-1">No resume uploaded</h4>
                <p className="text-sm text-slate-500 mb-6 max-w-xs">Upload your resume to allow recruiters to download it directly from your digital card.</p>
                <button className="btn-primary" onClick={() => document.getElementById('resume-upload').click()}>
                  <Upload className="w-4 h-4" /> Upload Now
                </button>
              </div>
            )}
          </div>

          {/* Upload New */}
          <div className="card p-8">
            <h3 className="text-lg font-bold mb-6">Replace Resume</h3>
            <div 
              className="border-2 border-dashed border-primary-100 bg-primary-50/20 rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-primary-50/40 transition-all group"
              onClick={() => document.getElementById('resume-upload').click()}
            >
              <input type="file" id="resume-upload" className="hidden" accept=".pdf" />
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {isUploading ? (
                  <RefreshCcw className="w-6 h-6 text-primary-600 animate-spin" />
                ) : (
                  <Upload className="w-6 h-6 text-primary-600" />
                )}
              </div>
              <p className="font-bold text-slate-900 mb-1">
                {isUploading ? 'Uploading your file...' : 'Click to upload or drag and drop'}
              </p>
              <p className="text-sm text-slate-500">PDF only (Max 2MB)</p>
            </div>
            
            {isUploading && (
              <div className="mt-6 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2 }}
                  className="h-full bg-primary-600"
                ></motion.div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="card bg-slate-900 text-white border-none">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-primary-400" /> Resume Tips
            </h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center shrink-0 font-bold text-xs">1</div>
                Keep it to 1-2 pages maximum.
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center shrink-0 font-bold text-xs">2</div>
                Use a professional filename (e.g. Name_Resume.pdf).
              </li>
              <li className="flex gap-3">
                <div className="w-5 h-5 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center shrink-0 font-bold text-xs">3</div>
                Ensure all links in the PDF are clickable.
              </li>
            </ul>
          </div>

          <div className="card">
            <h4 className="font-bold text-slate-900 mb-4">Resume Visibility</h4>
            <div className="flex items-center justify-between py-3 border-b border-slate-100">
              <span className="text-sm text-slate-600">Public Download</span>
              <div className="w-12 h-6 bg-primary-600 rounded-full relative p-1 cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute right-1"></div>
              </div>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm text-slate-600">Email on Download</span>
              <div className="w-12 h-6 bg-slate-200 rounded-full relative p-1 cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute left-1"></div>
              </div>
            </div>
            <p className="text-[10px] text-slate-400 mt-4 leading-relaxed">
              When "Public Download" is off, users must request access to see your resume.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeManager;

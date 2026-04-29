import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Download, 
  Share2, 
  Copy, 
  Smartphone, 
  Globe,
  ExternalLink,
  RefreshCcw,
  Check
} from 'lucide-react';
import { motion } from 'framer-motion';

const MyCard = () => {
  const [copied, setCopied] = useState(false);
  const username = "sanjaykumar";
  const profileUrl = `instantcard.com/u/${username}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://${profileUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">My Digital Card</h1>
        <p className="text-slate-500">Your unique QR code and profile link for networking.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* QR Code Section */}
        <div className="card p-10 flex flex-col items-center text-center">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 mb-8 relative group">
            <QRCodeSVG 
              value={`https://${profileUrl}`} 
              size={240}
              level="H"
              includeMargin={false}
              fgColor="#1e293b"
            />
            <div className="absolute inset-0 bg-primary-600/5 backdrop-blur-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl">
              <button className="bg-white p-3 rounded-full shadow-lg text-primary-600 hover:scale-110 transition-transform">
                <RefreshCcw className="w-6 h-6" />
              </button>
            </div>
          </div>

          <h3 className="text-xl font-bold mb-2">Ready to Scan</h3>
          <p className="text-slate-500 text-sm mb-8 max-w-xs">
            Recruiters can scan this code to see your full profile, resume, and contact details instantly.
          </p>

          <div className="flex gap-4 w-full">
            <button className="btn-primary flex-1 py-3">
              <Download className="w-5 h-5" /> Download PNG
            </button>
            <button className="btn-secondary flex-1 py-3">
              <Share2 className="w-5 h-5" /> Share
            </button>
          </div>
        </div>

        {/* Profile Link & vCard Section */}
        <div className="space-y-6">
          <div className="card">
            <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary-600" /> Public Profile Link
            </h4>
            <div className="flex items-center gap-2 p-2 bg-slate-50 border border-slate-200 rounded-xl">
              <span className="flex-1 px-3 text-sm font-medium text-slate-600 truncate">{profileUrl}</span>
              <button 
                onClick={handleCopy}
                className={`p-2.5 rounded-lg transition-all ${copied ? 'bg-green-100 text-green-600' : 'bg-white hover:bg-slate-100 text-slate-500'}`}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="card">
            <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-primary-600" /> Save Contact (vCard)
            </h4>
            <p className="text-sm text-slate-500 mb-6">
              When someone scans your code, they can save your details directly to their phone's contacts.
            </p>
            <button className="btn-secondary w-full justify-center">
              <Download className="w-4 h-4" /> Download vCard
            </button>
          </div>

          <div className="card border-primary-100 bg-primary-50/30">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                <ExternalLink className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1">Preview Public Page</h4>
                <p className="text-sm text-slate-500 mb-4">See what recruiters see when they visit your profile.</p>
                <a href={`/u/${username}`} target="_blank" className="text-sm font-bold text-primary-600 hover:underline">
                  Open Preview →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyCard;

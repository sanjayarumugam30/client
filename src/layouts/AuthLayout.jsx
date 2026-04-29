import { Link } from 'react-router-dom';
import { CreditCard, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-24 py-12">
        <div className="max-w-md w-full mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-primary-600 mb-12 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to home
          </Link>
          
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
              <CreditCard className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">InstantCard</span>
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900 mb-2">{title}</h2>
          <p className="text-slate-500 mb-10">{subtitle}</p>

          {children}
        </div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex flex-1 bg-primary-600 relative overflow-hidden items-center justify-center p-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-700 to-primary-500 opacity-90"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-900/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 glass rounded-[2.5rem] p-8 shadow-2xl max-w-lg w-full"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-white p-1">
              <img src="https://i.pravatar.cc/150?u=jane" className="w-full h-full rounded-[0.8rem]" alt="Profile" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-white">Jane Cooper</h4>
              <p className="text-primary-100">Senior UI Designer</p>
            </div>
          </div>
          
          <div className="space-y-4 mb-8">
            <div className="h-2 w-full bg-white/20 rounded-full"></div>
            <div className="h-2 w-4/5 bg-white/20 rounded-full"></div>
            <div className="h-2 w-2/3 bg-white/20 rounded-full"></div>
          </div>

          <div className="flex justify-between items-end">
            <div className="w-24 h-24 bg-white rounded-xl p-2">
              <div className="w-full h-full bg-slate-100 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">QR Code</span>
              </div>
            </div>
            <p className="text-primary-100 text-sm font-medium italic">"The easiest way to share my portfolio during events."</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';
import AuthLayout from '../layouts/AuthLayout';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Register attempt:', formData);
  };

  return (
    <AuthLayout 
      title="Create your account" 
      subtitle="Join 10,000+ students building their digital identity"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">I am a...</label>
          <div className="grid grid-cols-2 gap-4">
            <button 
              type="button"
              onClick={() => setFormData({...formData, role: 'student'})}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${formData.role === 'student' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-100 text-slate-500 hover:border-slate-200'}`}
            >
              <GraduationCap className="w-6 h-6" />
              <span className="text-xs font-bold uppercase tracking-wider">Student</span>
            </button>
            <button 
              type="button"
              onClick={() => setFormData({...formData, role: 'recruiter'})}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${formData.role === 'recruiter' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-100 text-slate-500 hover:border-slate-200'}`}
            >
              <Briefcase className="w-6 h-6" />
              <span className="text-xs font-bold uppercase tracking-wider">Recruiter</span>
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              className="input-field pl-12" 
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="email" 
              className="input-field pl-12" 
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="password" 
              className="input-field pl-12" 
              placeholder="Min. 8 characters"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>
          <p className="text-[10px] text-slate-400 mt-2">Use at least 8 characters with letters, numbers & symbols.</p>
        </div>

        <div className="flex items-start gap-2 py-2">
          <input type="checkbox" id="terms" className="mt-1 w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" required />
          <label htmlFor="terms" className="text-xs text-slate-500 leading-normal">
            I agree to the <Link to="/terms" className="text-primary-600 hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-primary-600 hover:underline">Privacy Policy</Link>.
          </label>
        </div>

        <button type="submit" className="btn-primary w-full py-4 text-lg">
          Create Account <ArrowRight className="w-5 h-5" />
        </button>

        <p className="text-center text-slate-600 mt-6">
          Already have an account? {' '}
          <Link to="/login" className="font-bold text-primary-600 hover:text-primary-700">Log in</Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Register;

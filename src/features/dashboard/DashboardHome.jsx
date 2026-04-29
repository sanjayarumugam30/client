import { 
  Users, 
  QrCode, 
  Download, 
  Eye, 
  ArrowUpRight,
  PlusCircle,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ icon: Icon, label, value, trend, color }) => (
  <div className="card group hover:border-primary-500 transition-all cursor-default">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
        <Icon className="w-6 h-6" />
      </div>
      {trend && (
        <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
          <ArrowUpRight className="w-3 h-3 mr-1" /> {trend}
        </span>
      )}
    </div>
    <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
    <h3 className="text-2xl font-extrabold text-slate-900">{value}</h3>
  </div>
);

const DashboardHome = () => {
  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Welcome back, Sanjay! 👋</h1>
          <p className="text-slate-500">Your digital card is active and getting views. Keep it updated!</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary py-2.5">
            <ExternalLink className="w-4 h-4" /> View My Card
          </button>
          <button className="btn-primary py-2.5">
            <PlusCircle className="w-4 h-4" /> Share Card
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Eye} label="Total Views" value="1,284" trend="12%" color="bg-blue-500" />
        <StatCard icon={QrCode} label="QR Scans" value="452" trend="8%" color="bg-purple-500" />
        <StatCard icon={Download} label="Resume Downloads" value="86" trend="24%" color="bg-indigo-500" />
        <StatCard icon={Users} label="Recruiter Visits" value="12" trend="5%" color="bg-orange-500" />
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Feed/Activity */}
        <div className="lg:col-span-2 space-y-8">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Recent Profile Scans</h3>
              <button className="text-sm font-semibold text-primary-600 hover:underline">View all</button>
            </div>
            <div className="space-y-6">
              {[
                { location: 'New York, USA', device: 'iPhone 15 Pro', time: '2 hours ago', icon: '🇺🇸' },
                { location: 'London, UK', device: 'MacBook Pro', time: '5 hours ago', icon: '🇬🇧' },
                { location: 'Mumbai, India', device: 'Samsung S24', time: '1 day ago', icon: '🇮🇳' },
                { location: 'Berlin, Germany', device: 'Chrome / Windows', time: '2 days ago', icon: '🇩🇪' },
              ].map((scan, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-xl shadow-sm group-hover:scale-110 transition-transform">
                    {scan.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900">{scan.location}</p>
                    <p className="text-xs text-slate-500">{scan.device}</p>
                  </div>
                  <span className="text-xs font-medium text-slate-400">{scan.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar/Call to Actions */}
        <div className="space-y-8">
          <div className="card bg-slate-900 text-white border-none relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-3">Upgrade to Pro</h3>
              <p className="text-slate-400 text-sm mb-6">Unlock custom QR styles, advanced analytics, and recruiter boosts.</p>
              <button className="w-full btn-primary bg-primary-500 hover:bg-primary-600 border-none">
                Go Pro for ₹99/mo
              </button>
            </div>
          </div>

          <div className="card border-dashed border-2 border-slate-200 bg-transparent flex flex-col items-center justify-center text-center p-8">
            <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
              <PlusCircle className="w-8 h-8 text-slate-300" />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">Connect a Portfolio</h4>
            <p className="text-xs text-slate-500 mb-6">Link your GitHub or personal website to your card.</p>
            <button className="text-sm font-bold text-primary-600 hover:text-primary-700">Add Link +</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;

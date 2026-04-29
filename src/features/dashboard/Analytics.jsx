import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  MousePointer2, 
  Clock,
  Calendar,
  Filter
} from 'lucide-react';

const data = [
  { name: 'Mon', scans: 45, views: 120 },
  { name: 'Tue', scans: 52, views: 145 },
  { name: 'Wed', scans: 38, views: 110 },
  { name: 'Thu', scans: 65, views: 190 },
  { name: 'Fri', scans: 48, views: 160 },
  { name: 'Sat', scans: 25, views: 90 },
  { name: 'Sun', scans: 32, views: 105 },
];

const Analytics = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Analytics</h1>
          <p className="text-slate-500">Deep dive into your profile performance and engagement.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select className="pl-10 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-primary-500/20 appearance-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>All Time</option>
            </select>
          </div>
          <button className="btn-secondary py-2.5">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Avg. Weekly Scans', value: '42', change: '+12.5%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Unique Visitors', value: '892', change: '+5.2%', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'CTR (Scan/View)', value: '38%', change: '-2.1%', icon: MousePointer2, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Peak Scan Time', value: '2 PM', change: 'Consistent', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((stat, i) => (
          <div key={i} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-bold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-extrabold text-slate-900">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card p-8">
          <h3 className="text-lg font-bold mb-8">Scan & View Trends</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorScans" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    padding: '12px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="scans" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorScans)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-8">
          <h3 className="text-lg font-bold mb-8">Visitor Devices</h3>
          <div className="space-y-6">
            {[
              { label: 'Mobile (iOS/Android)', value: 72, color: 'bg-primary-500' },
              { label: 'Desktop (Windows/Mac)', value: 24, color: 'bg-slate-800' },
              { label: 'Other', value: 4, color: 'bg-slate-300' },
            ].map((device) => (
              <div key={device.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-slate-600">{device.label}</span>
                  <span className="font-bold text-slate-900">{device.value}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full">
                  <div 
                    className={`h-full rounded-full ${device.color}`} 
                    style={{ width: `${device.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 p-4 rounded-2xl bg-primary-50 border border-primary-100">
            <p className="text-xs text-primary-700 font-medium leading-relaxed">
              <span className="font-bold">Insight:</span> Most of your traffic comes from mobile devices via QR scans. Ensure your profile looks perfect on small screens!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;

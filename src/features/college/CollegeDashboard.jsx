import { 
  Users, 
  UserPlus, 
  PieChart, 
  Download, 
  MoreVertical,
  CheckCircle2,
  TrendingUp,
  Briefcase
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  ResponsiveContainer,
  Cell 
} from 'recharts';

const placementData = [
  { name: 'Engineering', placed: 85, total: 100 },
  { name: 'Design', placed: 42, total: 50 },
  { name: 'Business', placed: 65, total: 80 },
  { name: 'Science', placed: 30, total: 60 },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#6366f1', '#f59e0b'];

const CollegeDashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">College Admin Dashboard</h1>
          <p className="text-slate-500">Manage students, track placements, and generate reports.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary">
            <Download className="w-4 h-4" /> Export Stats
          </button>
          <button className="btn-primary">
            <UserPlus className="w-4 h-4" /> Add Students
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-primary-600 text-white border-none p-8">
          <p className="text-primary-100 text-sm font-bold uppercase tracking-wider mb-2">Total Students</p>
          <h3 className="text-4xl font-extrabold mb-6">2,480</h3>
          <div className="flex items-center gap-2 text-xs font-medium bg-white/10 w-fit px-3 py-1 rounded-full">
            <TrendingUp className="w-3 h-3" /> +12% from last batch
          </div>
        </div>
        <div className="card p-8">
          <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Profiles Active</p>
          <h3 className="text-4xl font-extrabold text-slate-900 mb-6">1,924</h3>
          <div className="w-full h-2 bg-slate-100 rounded-full">
            <div className="w-[78%] h-full bg-green-500 rounded-full"></div>
          </div>
          <p className="text-xs text-slate-400 mt-2">78% of students have created cards</p>
        </div>
        <div className="card p-8">
          <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Placement Rate</p>
          <h3 className="text-4xl font-extrabold text-slate-900 mb-6">62%</h3>
          <div className="flex items-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                  <img src={`https://i.pravatar.cc/150?u=${i+10}`} alt="User" />
                </div>
              ))}
            </div>
            <span className="text-xs text-slate-500 font-medium">+154 placed this month</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Placement by Department */}
        <div className="card p-8">
          <h3 className="text-lg font-bold mb-8">Placement by Department</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={placementData}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Bar dataKey="placed" radius={[6, 6, 0, 0]}>
                  {placementData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Student Activity */}
        <div className="card p-8">
          <h3 className="text-lg font-bold mb-6">Recent Student Activity</h3>
          <div className="space-y-6">
            {[
              { name: 'Karan Mehra', action: 'placed at Google', time: '2 hours ago', icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-50' },
              { name: 'Neha Gupta', action: 'updated profile skills', time: '4 hours ago', icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
              { name: 'Vikram Singh', action: 'uploaded new resume', time: 'Yesterday', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
              { name: 'Sneha Rao', action: 'generated QR code', time: 'Yesterday', icon: PieChart, color: 'text-orange-600', bg: 'bg-orange-50' },
            ].map((activity, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl ${activity.bg} ${activity.color} flex items-center justify-center shrink-0`}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-900">{activity.name}</p>
                  <p className="text-xs text-slate-500">{activity.action}</p>
                </div>
                <span className="text-xs text-slate-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Student List (Compact) */}
      <div className="card overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold">Manage Students</h3>
          <button className="text-sm font-bold text-primary-600 hover:underline">View All Students</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-8 py-4">Student</th>
              <th className="px-8 py-4">Department</th>
              <th className="px-8 py-4">Status</th>
              <th className="px-8 py-4">Views</th>
              <th className="px-8 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {[1, 2, 3, 4, 5].map((i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-4 font-bold text-slate-900">Student Name {i}</td>
                <td className="px-8 py-4 text-slate-600">Computer Science</td>
                <td className="px-8 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${i % 2 === 0 ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
                    {i % 2 === 0 ? 'Placed' : 'Searching'}
                  </span>
                </td>
                <td className="px-8 py-4 text-slate-600">{150 * i}</td>
                <td className="px-8 py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-slate-900">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CollegeDashboard;

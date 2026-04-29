import { useState } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Download, 
  Bookmark,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

const RecruiterPortal = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const students = [
    { id: 1, name: 'Sanjay Kumar', title: 'Full Stack Developer', college: 'MIT Academy', location: 'Bangalore', skills: ['React', 'Node.js'], image: 'https://i.pravatar.cc/150?u=sanjay' },
    { id: 2, name: 'Priya Sharma', title: 'UI/UX Designer', college: 'IIT Bombay', location: 'Mumbai', skills: ['Figma', 'UI Design'], image: 'https://i.pravatar.cc/150?u=priya' },
    { id: 3, name: 'Rahul Verma', title: 'Data Scientist', college: 'BITS Pilani', location: 'Delhi', skills: ['Python', 'ML'], image: 'https://i.pravatar.cc/150?u=rahul' },
    { id: 4, name: 'Ananya Iyer', title: 'Product Manager', college: 'SRM University', location: 'Chennai', skills: ['Product', 'Agile'], image: 'https://i.pravatar.cc/150?u=ananya' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Recruiter Portal</h1>
        <p className="text-slate-500">Discover and connect with top student talent.</p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by skill, college, or role..." 
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <button className="btn-secondary py-3">
            <Filter className="w-4 h-4" /> Filters
          </button>
          <button className="btn-primary py-3 px-8">
            Search Talent
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Filters Sidebar (Mock) */}
        <div className="hidden lg:block space-y-6">
          <div className="card">
            <h4 className="font-bold mb-4">Location</h4>
            <div className="space-y-3">
              {['Bangalore', 'Mumbai', 'Delhi', 'Remote'].map(loc => (
                <label key={loc} className="flex items-center gap-3 text-sm text-slate-600 cursor-pointer hover:text-primary-600">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary-600" /> {loc}
                </label>
              ))}
            </div>
          </div>
          <div className="card">
            <h4 className="font-bold mb-4">Experience Level</h4>
            <div className="space-y-3">
              {['Fresher', 'Intern', 'Junior (1-2 yrs)'].map(exp => (
                <label key={exp} className="flex items-center gap-3 text-sm text-slate-600 cursor-pointer hover:text-primary-600">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary-600" /> {exp}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span>Showing <span className="font-bold text-slate-900">248</span> candidates</span>
            <select className="bg-transparent font-bold text-slate-900 outline-none cursor-pointer">
              <option>Relevance</option>
              <option>Newest First</option>
              <option>Top Rated</option>
            </select>
          </div>

          <div className="space-y-4">
            {students.map((student) => (
              <div key={student.id} className="card p-6 flex flex-col md:flex-row md:items-center gap-6 group hover:border-primary-500 transition-all cursor-pointer">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                  <img src={student.image} alt={student.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-slate-900 truncate">{student.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-primary-50 text-primary-600 text-[10px] font-bold uppercase tracking-wider">Top Talent</span>
                  </div>
                  <p className="text-sm font-medium text-slate-600 mb-3">{student.title}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><GraduationCap className="w-3.5 h-3.5" /> {student.college}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {student.location}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 md:w-48">
                  {student.skills.map(skill => (
                    <span key={skill} className="px-2 py-1 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button className="p-2.5 rounded-xl bg-slate-50 text-slate-400 hover:text-primary-600 hover:bg-primary-50 transition-all">
                    <Bookmark className="w-5 h-5" />
                  </button>
                  <button className="p-2.5 rounded-xl bg-primary-600 text-white shadow-lg shadow-primary-500/20 hover:bg-primary-700 transition-all">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button className="w-full py-4 text-sm font-bold text-slate-500 hover:text-primary-600 transition-colors">
            Load More Candidates
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecruiterPortal;

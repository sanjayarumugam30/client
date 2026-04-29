import { useState } from 'react';
import { 
  User, 
  Mail, 
  MapPin, 
  Globe, 
  Linkedin, 
  Github, 
  Twitter, 
  Save,
  Plus,
  X,
  Camera
} from 'lucide-react';

const EditProfile = () => {
  const [skills, setSkills] = useState(['React', 'Node.js', 'UI Design', 'Figma']);
  const [newSkill, setNewSkill] = useState('');

  const addSkill = (e) => {
    e.preventDefault();
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Edit Profile</h1>
        <p className="text-slate-500">Update your professional details and social presence.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Basic Info */}
          <section className="card space-y-6">
            <h3 className="text-lg font-bold border-b border-slate-100 pb-4">Basic Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" className="input-field pl-10 py-2.5" defaultValue="Sanjay Kumar" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Professional Title</label>
                <input type="text" className="input-field py-2.5" placeholder="e.g. Full Stack Developer" defaultValue="Student @ MIT" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Bio</label>
                <textarea 
                  className="input-field min-h-[120px] resize-none" 
                  placeholder="Tell us about yourself..."
                  defaultValue="Passionate software engineering student with a focus on building modern web applications. Currently looking for internships."
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="text" className="input-field pl-10 py-2.5" defaultValue="Bangalore, India" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">College / University</label>
                <input type="text" className="input-field py-2.5" defaultValue="MIT Academy of Engineering" />
              </div>
            </div>
          </section>

          {/* Skills */}
          <section className="card space-y-6">
            <h3 className="text-lg font-bold border-b border-slate-100 pb-4">Skills</h3>
            <div>
              <div className="flex flex-wrap gap-2 mb-6">
                {skills.map((skill) => (
                  <span key={skill} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-50 text-primary-700 text-sm font-bold border border-primary-100">
                    {skill}
                    <button onClick={() => removeSkill(skill)} className="p-0.5 hover:bg-primary-200 rounded-md transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              <form onSubmit={addSkill} className="flex gap-2">
                <input 
                  type="text" 
                  className="input-field py-2 flex-1" 
                  placeholder="Add a skill (e.g. Python)" 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                />
                <button type="submit" className="btn-secondary py-2 px-4">
                  <Plus className="w-4 h-4" /> Add
                </button>
              </form>
            </div>
          </section>

          {/* Social Links */}
          <section className="card space-y-6">
            <h3 className="text-lg font-bold border-b border-slate-100 pb-4">Social Links</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5 text-slate-600" />
                </div>
                <input type="text" className="input-field py-2" placeholder="LinkedIn Profile URL" />
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                  <Github className="w-5 h-5 text-slate-600" />
                </div>
                <input type="text" className="input-field py-2" placeholder="GitHub Profile URL" />
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-slate-600" />
                </div>
                <input type="text" className="input-field py-2" placeholder="Portfolio Website URL" />
              </div>
            </div>
          </section>

          <div className="flex justify-end gap-4">
            <button className="btn-secondary">Discard Changes</button>
            <button className="btn-primary">
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </div>

        {/* Profile Image Section */}
        <div className="space-y-8">
          <section className="card flex flex-col items-center text-center p-8">
            <h3 className="text-lg font-bold mb-6">Profile Photo</h3>
            <div className="relative group">
              <div className="w-40 h-40 rounded-[2rem] bg-slate-100 border-4 border-white shadow-xl overflow-hidden relative">
                <img src="https://i.pravatar.cc/150?u=sanjay" alt="Profile" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                  <Camera className="text-white w-8 h-8" />
                </div>
              </div>
              <button className="absolute -bottom-2 -right-2 bg-primary-600 text-white p-2.5 rounded-xl shadow-lg border-2 border-white hover:scale-110 transition-transform">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500 mt-6 leading-relaxed">
              Allowed JPG, GIF or PNG. <br /> Max size of 800kB
            </p>
          </section>

          <div className="card bg-orange-50 border-orange-100">
            <h4 className="font-bold text-orange-800 text-sm mb-2">Profile Strength</h4>
            <div className="w-full h-2 bg-orange-200 rounded-full mb-3">
              <div className="w-4/5 h-full bg-orange-500 rounded-full"></div>
            </div>
            <p className="text-xs text-orange-700">Almost there! Add a portfolio link to reach 100%.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;

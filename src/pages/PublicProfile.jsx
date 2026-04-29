import { 
  Download, 
  Linkedin, 
  Github, 
  Globe, 
  Twitter, 
  Mail, 
  MapPin, 
  GraduationCap,
  ExternalLink,
  Save,
  MessageSquare,
  Share2
} from 'lucide-react';
import { motion } from 'framer-motion';

const PublicProfile = () => {
  const user = {
    name: "Sanjay Kumar",
    title: "Full Stack Developer & UI Designer",
    college: "MIT Academy of Engineering",
    bio: "Passionate about building scalable web applications and crafting beautiful user experiences. Currently exploring the intersection of AI and frontend engineering.",
    location: "Bangalore, India",
    profileImage: "https://i.pravatar.cc/150?u=sanjay",
    skills: ["React", "Node.js", "Tailwind CSS", "MongoDB", "Framer Motion", "Python", "UI Design"],
    links: {
      linkedin: "#",
      github: "#",
      portfolio: "#",
      twitter: "#"
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Cover/Header */}
      <div className="h-48 bg-gradient-to-br from-primary-600 to-primary-800 relative">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
      </div>

      <div className="max-w-2xl mx-auto px-6 -mt-24 pb-20 relative z-10">
        {/* Profile Card */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass rounded-[2.5rem] p-8 shadow-2xl mb-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-40 h-40 rounded-[2.5rem] bg-white border-8 border-white shadow-xl overflow-hidden mb-6 -mt-24">
              <img src={user.profileImage} alt={user.name} className="w-full h-full object-cover" />
            </div>
            
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{user.name}</h1>
            <p className="text-primary-600 font-bold mb-4">{user.title}</p>
            
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500 mb-8">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {user.location}</span>
              <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4" /> {user.college}</span>
            </div>

            <div className="flex gap-4 w-full mb-8">
              <button className="btn-primary flex-1 py-4 shadow-primary-500/30">
                <Download className="w-5 h-5" /> Download Resume
              </button>
              <button className="btn-secondary flex-1 py-4">
                <Save className="w-5 h-5" /> Save Contact
              </button>
            </div>

            <p className="text-slate-600 leading-relaxed italic">
              "{user.bio}"
            </p>
          </div>
        </motion.div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          {[
            { icon: Linkedin, label: 'LinkedIn', color: 'bg-blue-600' },
            { icon: Github, label: 'GitHub', color: 'bg-slate-900' },
            { icon: Globe, label: 'Portfolio', color: 'bg-primary-500' },
            { icon: Twitter, label: 'Twitter', color: 'bg-sky-500' },
          ].map((item, i) => (
            <motion.a
              key={item.label}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#"
              className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary-200 hover:bg-white transition-all shadow-sm group"
            >
              <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center text-white shrink-0 shadow-lg shadow-black/5`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className="font-bold text-slate-900">{item.label}</span>
            </motion.a>
          ))}
        </div>

        {/* Skills */}
        <div className="card mb-8">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            Professional Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {user.skills.map(skill => (
              <span key={skill} className="px-4 py-2 rounded-xl bg-primary-50 text-primary-700 text-sm font-bold border border-primary-100">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl -mr-10 -mt-10"></div>
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Let's Connect</h3>
            <p className="text-slate-400 mb-8">Interested in working together or just want to say hi?</p>
            <div className="space-y-4">
              <a href={`mailto:sanjay@example.com`} className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium">Email Me</p>
                  <p className="font-bold">sanjay@example.com</p>
                </div>
                <ExternalLink className="w-4 h-4 ml-auto text-slate-500" />
              </a>
              <button className="w-full btn-primary bg-primary-600 hover:bg-primary-700 border-none py-4">
                <MessageSquare className="w-5 h-5" /> Message on WhatsApp
              </button>
            </div>
          </div>
        </div>

        <footer className="mt-12 text-center">
          <p className="text-sm text-slate-400 flex items-center justify-center gap-1.5">
            Created with <span className="text-red-500">❤️</span> using <span className="font-bold text-slate-600">InstantCard</span>
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button className="text-xs font-bold text-primary-600 uppercase tracking-widest hover:underline">Create Your Own Card</button>
          </div>
        </footer>
      </div>

      {/* Floating Share Button (Mobile) */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform z-50">
        <Share2 className="w-6 h-6" />
      </button>
    </div>
  );
};

export default PublicProfile;

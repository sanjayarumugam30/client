import { motion } from 'framer-motion';
import { 
  Zap, 
  Share2, 
  BarChart3, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2,
  Users,
  Smartphone,
  Globe,
  CreditCard
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-100 text-primary-600 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              Trusted by 10,000+ Students
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
              Your Professional Identity, <br />
              <span className="gradient-text">Instantly Shared.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              Create a smart digital business card that showcases your resume, portfolio, and skills. Scan. Connect. Succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="btn-primary text-lg px-8">
                Create Your Card Now <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="btn-secondary text-lg px-8">
                View Sample Card
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-sm text-slate-500">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
                  </div>
                ))}
              </div>
              <p>Joined by students from <span className="font-bold text-slate-900">MIT, Stanford, & IITs</span></p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 glass rounded-[2.5rem] p-4 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1074" 
                alt="App Demo" 
                className="rounded-[2rem] w-full shadow-inner"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary-200/50 rounded-full blur-3xl -z-0 animate-pulse"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-200/50 rounded-full blur-3xl -z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="section-title mb-4">Everything You Need to <span className="gradient-text">Stand Out</span></h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              InstantCard provides a suite of tools designed to make your networking seamless and professional.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: "Instant QR Access", desc: "One scan is all it takes. Recruiters get your full profile instantly." },
              { icon: Share2, title: "Seamless Sharing", desc: "Share via WhatsApp, LinkedIn, or Email with a single tap." },
              { icon: BarChart3, title: "Real-time Analytics", desc: "Track who's viewing your profile and downloading your resume." },
              { icon: Globe, title: "Custom URL", desc: "Get a professional username-based link like instantcard.com/u/john" },
              { icon: Smartphone, title: "vCard Integration", desc: "People can save your contact details directly to their phone." },
              { icon: ShieldCheck, title: "Secure & Private", desc: "You control what info is public and who can see your resume." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-primary-100 hover:bg-white hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-primary-600 group-hover:text-white transition-colors">
                  <feature.icon className="w-8 h-8 text-primary-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="section-title mb-4">Simple, Transparent <span className="gradient-text">Pricing</span></h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Choose the plan that fits your career stage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Free Plan */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-primary-500 transition-all flex flex-col">
              <h3 className="text-xl font-bold mb-2">Student Free</h3>
              <p className="text-slate-500 mb-6">Basic identity for beginners</p>
              <div className="text-4xl font-extrabold mb-8">₹0 <span className="text-lg font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                {["Basic Profile Page", "Static QR Code", "3 Social Links", "Public Profile Link"].map(item => (
                  <li key={item} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-green-500" /> {item}
                  </li>
                ))}
              </ul>
              <button className="btn-secondary w-full">Start for Free</button>
            </div>

            {/* Pro Plan */}
            <div className="p-8 rounded-3xl bg-white border-2 border-primary-500 relative shadow-2xl flex flex-col scale-105 z-10">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                MOST POPULAR
              </div>
              <h3 className="text-xl font-bold mb-2">Job Seeker Pro</h3>
              <p className="text-slate-500 mb-6">The ultimate tool for placement</p>
              <div className="text-4xl font-extrabold mb-8">₹99 <span className="text-lg font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                {["Everything in Free", "Advanced Analytics", "Unlimited Social Links", "Custom QR Styles", "Resume Visibility Boost", "vCard Export"].map(item => (
                  <li key={item} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-primary-500" /> {item}
                  </li>
                ))}
              </ul>
              <button className="btn-primary w-full shadow-primary-500/40">Go Pro Now</button>
            </div>

            {/* Recruiter Plan */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 hover:border-primary-500 transition-all flex flex-col">
              <h3 className="text-xl font-bold mb-2">Recruiter</h3>
              <p className="text-slate-500 mb-6">Find the best talent instantly</p>
              <div className="text-4xl font-extrabold mb-8">₹999 <span className="text-lg font-normal text-slate-400">/mo</span></div>
              <ul className="space-y-4 mb-10 flex-grow">
                {["Unlimited Student Search", "Candidate Shortlisting", "Bulk Resume Download", "Direct Contact Option", "College Filters"].map(item => (
                  <li key={item} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-blue-500" /> {item}
                  </li>
                ))}
              </ul>
              <button className="btn-secondary w-full">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <CreditCard className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold">InstantCard</span>
            </div>
            <p className="text-slate-400 max-w-xs mb-8">
              Helping the next generation of professionals build their digital identity and connect with opportunities.
            </p>
            <div className="flex gap-4">
              {/* Social icons would go here */}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Digital Card</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">QR System</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-slate-800 mt-20 pt-8 text-center text-slate-500 text-sm">
          © {new Date().getFullYear()} InstantCard. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

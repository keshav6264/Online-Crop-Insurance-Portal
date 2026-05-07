import { motion } from "motion/react";
import { Shield, CloudRain, Thermometer, TrendingUp, CheckCircle2, Phone, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 h-20 flex items-center">
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
            <Shield size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900" id="nav-title">SUM</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-emerald-600 transition-colors">Home</Link>
          <Link to="/calculator" className="hover:text-emerald-600 transition-colors">Premium Calculator</Link>
          <Link to="/apply" className="hover:text-emerald-600 transition-colors">Apply Now</Link>
          <Link to="/dashboard" className="px-5 py-2.5 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-all shadow-sm shadow-emerald-200">
            Client Portal
          </Link>
        </div>
      </div>
    </nav>
  );
};

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden" id="hero-section">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-emerald-700 uppercase bg-emerald-50 rounded-full border border-emerald-100">
              Trusted by 50,000+ Farmers
            </span>
            <h1 className="text-6xl md:text-7xl font-bold text-gray-900 leading-[1.1] mb-8 tracking-tight">
              Safeguard your harvest, <br />
              <span className="text-emerald-600">secure your future.</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl">
              Comprehensive crop insurance solutions tailored to your unique farm size, crop type, and regional weather patterns. 
              Get protected in under 10 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/apply" className="px-8 py-4 bg-emerald-600 text-white rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2">
                Start Your Coverage <ArrowRight size={20} />
              </Link>
              <Link to="/calculator" className="px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-xl font-bold text-lg hover:border-emerald-200 transition-all flex items-center justify-center">
                Calculate Premium
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
        <div className="relative h-full w-full">
          <img 
            src="https://images.unsplash.com/photo-1500382017468-9049fee74a62?q=80&w=2667&auto=format&fit=crop" 
            alt="Farm landscape" 
            className="h-full w-full object-cover rounded-l-[80px]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent to-white" />
        </div>
      </div>
    </section>
  );
};


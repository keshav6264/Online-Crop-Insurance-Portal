import { Navbar, Hero } from "../components/Core";
import { Features } from "../components/Features";
import { PremiumCalculator } from "../components/PremiumCalculator";
import { motion } from "motion/react";
import { Shield, ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";

export const LandingPage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      
      {/* Social Proof / Stats Section */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 text-center">
            {[
              { val: "50k+", label: "Farmers Insured" },
              { val: "₹2.4B", label: "Volume Covered" },
              { val: "99.4%", label: "Claim Success" },
              { val: "24/7", label: "Satellite Monitoring" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <div className="text-5xl font-black mb-2 tracking-tighter">{stat.val}</div>
                <div className="text-emerald-100 text-sm font-bold uppercase tracking-widest opacity-80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PremiumCalculator />

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-gray-50 rounded-[64px] p-12 lg:p-24 text-center max-w-5xl mx-auto border border-gray-100">
            <Shield className="w-16 h-16 text-emerald-600 mx-auto mb-8" />
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8 tracking-tight">
              Ready to protect your legacy?
            </h2>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join the thousands of smart farmers who use SUM to de-risk their seasons and ensure financial stability regardless of the weather.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/apply" className="px-10 py-5 bg-emerald-600 text-white rounded-2xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200 flex items-center justify-center gap-3">
                Apply for Coverage <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
        {/* Background decorative elements */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl opacity-50" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-200/50 rounded-full blur-3xl opacity-50" />
      </section>

      {/* Footer */}
      <footer className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white">
                  <Shield size={24} />
                </div>
                <span className="text-2xl font-black tracking-tight">SUM</span>
              </div>
              <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
                Leading the digital revolution in agricultural risk management. We provide peace of mind for the world's most important profession.
              </p>
              <div className="flex gap-4">
                {[1,2,3,4].map(sh => (
                  <div key={sh} className="w-10 h-10 bg-gray-800 rounded-lg hover:bg-emerald-600 transition-colors cursor-pointer" />
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-emerald-400">Solution</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><Link to="/calculator">Premium Calculator</Link></li>
                <li><Link to="/apply">Crop Coverage</Link></li>
                <li><Link to="/">Loss Assessment</Link></li>
                <li><Link to="/">Weather Data API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-emerald-400">Company</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li><Link to="/">About Us</Link></li>
                <li><Link to="/">Sustainability</Link></li>
                <li><Link to="/">Terms & Privacy</Link></li>
              </ul>
              <h4 className="font-bold mt-8 mb-6 text-emerald-400">Contact</h4>
              <ul className="space-y-4 text-gray-400 text-sm">
                <li>
                  <a href="mailto:keshavkaushal6264@gmail.com" className="hover:text-emerald-400 transition-colors break-all">
                    keshavkaushal6264@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-500 uppercase tracking-widest">
            <p>© 2026 SUM Financial Services. All rights reserved.</p>
            <p>Made with heart for the farming community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};


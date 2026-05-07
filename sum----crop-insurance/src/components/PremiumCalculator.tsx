import { useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Calculator, Wheat, Sprout, TreePine, ShieldCheck } from "lucide-react";

export const PremiumCalculator = () => {
  const [cropType, setCropType] = useState("paddy");
  const [acreage, setAcreage] = useState(5);
  const [region, setRegion] = useState("north");
  
  const crops = [
    { id: "paddy", name: "Paddy", icon: <Sprout size={18} />, rate: 15.5 },
    { id: "wheat", name: "Wheat", icon: <Wheat size={18} />, rate: 12.2 },
    { id: "corn", name: "Corn", icon: <Sprout size={18} />, rate: 18.8 },
    { id: "sugarcane", name: "Sugarcane", icon: <TreePine size={18} />, rate: 25.0 }
  ];

  const regions = [
    { id: "north", name: "North Zone", multiplier: 1.0 },
    { id: "south", name: "South Zone", multiplier: 1.1 },
    { id: "east", name: "East Zone", multiplier: 1.2 },
    { id: "west", name: "West Zone", multiplier: 0.95 }
  ];

  const currentCrop = crops.find(c => c.id === cropType);
  const currentRegion = regions.find(r => r.id === region);
  const premium = (currentCrop?.rate || 0) * acreage * (currentRegion?.multiplier || 1);

  return (
    <section className="py-24 bg-white" id="calculator">
      <div className="container mx-auto px-6">
        <div className="bg-gray-900 rounded-[48px] overflow-hidden p-8 lg:p-16 flex flex-col lg:flex-row gap-16">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider mb-8 border border-emerald-500/20">
              <Calculator size={14} />
              Instant Estimator
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8 tracking-tight">Calculate your coverage premium</h2>
            <div className="space-y-8">
              <div>
                <label className="text-sm font-medium text-gray-400 block mb-4">Crop Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {crops.map((crop) => (
                    <button
                      key={crop.id}
                      onClick={() => setCropType(crop.id)}
                      className={`flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                        cropType === crop.id 
                        ? "bg-emerald-600 border-emerald-500 text-white" 
                        : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600"
                      }`}
                    >
                      {crop.icon}
                      <span className="text-xs font-bold uppercase tracking-wide">{crop.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-400 block mb-4">Region</label>
                <select 
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="w-full bg-gray-800 border-2 border-gray-700 rounded-2xl p-4 text-white focus:border-emerald-500 outline-none appearance-none"
                >
                  {regions.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="text-sm font-medium text-gray-400">Total Acreage ({acreage} Acres)</label>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="100" 
                  value={acreage}
                  onChange={(e) => setAcreage(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[400px] bg-emerald-600 rounded-[32px] p-10 flex flex-col justify-between text-white shadow-2xl shadow-emerald-500/20 border border-emerald-500">
            <div>
              <p className="text-emerald-100 text-sm font-medium uppercase tracking-widest mb-2">Estimated Premium</p>
              <h3 className="text-6xl font-bold mb-8 tracking-tighter">
                ₹{premium.toFixed(2)}
                <span className="text-lg text-emerald-100 font-normal tracking-normal ml-2">/season</span>
              </h3>
              
              <div className="space-y-4 pt-8 border-t border-white/20">
                <div className="flex justify-between text-sm">
                  <span className="text-emerald-100">Sum Insured</span>
                  <span className="font-bold">₹{(premium * 12).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-emerald-100">Deductible</span>
                  <span className="font-bold">5% per claim</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-emerald-100">Government Subsidy</span>
                  <span className="font-bold">Applied: 30%</span>
                </div>
              </div>
            </div>

            <div className="pt-10">
              <Link to="/apply" className="w-full py-4 bg-white text-emerald-600 rounded-2xl font-bold hover:bg-emerald-50 transition-colors shadow-lg flex items-center justify-center">
                Continue to Application
              </Link>
              <p className="text-center text-[10px] text-emerald-100 mt-4 opacity-70 flex items-center justify-center gap-1 uppercase tracking-widest">
                <ShieldCheck size={10} /> Data protected by SUM Secure
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


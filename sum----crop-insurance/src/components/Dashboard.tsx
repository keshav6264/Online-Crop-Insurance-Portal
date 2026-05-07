import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  FileText, 
  AlertCircle, 
  History, 
  Settings, 
  TrendingUp, 
  CloudSun,
  Shield,
  Clock
} from "lucide-react";
import { cn } from "../lib/utils";

const policies = [
  { id: "POL-7821", crop: "Paddy", status: "Active", premium: 120, sum: 24000, date: "Apr 12, 2026" },
  { id: "POL-3490", crop: "Wheat", status: "Pending", premium: 95, sum: 18000, date: "May 02, 2026" },
];

const claims = [
  { id: "CLM-001", type: "Late Rain", amount: 1200, status: "Review", date: "May 01" },
  { id: "CLM-003", type: "Drought", amount: 3500, status: "Paid", date: "Feb 14" },
];

export const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-50 pt-20">
      <aside className="w-64 bg-white border-r border-gray-100 fixed h-full left-0 hidden md:block">
        <div className="p-8 space-y-2">
          {[
            { icon: <LayoutDashboard size={20} />, label: "Overview", active: true },
            { icon: <FileText size={20} />, label: "My Policies", active: false },
            { icon: <AlertCircle size={20} />, label: "Quick Claim", active: false },
            { icon: <History size={20} />, label: "Transactions", active: false },
            { icon: <Settings size={20} />, label: "Profile", active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all text-sm font-bold",
                item.active ? "bg-emerald-50 text-emerald-600 shadow-sm" : "text-gray-500 hover:bg-gray-50"
              )}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </div>
      </aside>

      <main className="flex-1 md:ml-64 p-8 lg:p-12">
        <div className="max-w-6xl mx-auto space-y-12">
          <header className="flex justify-between items-end">
            <div>
              <p className="text-emerald-600 font-bold text-xs uppercase tracking-widest mb-2">Farmer Dashboard</p>
              <h1 className="text-4xl font-black text-gray-900 tracking-tight">Welcome back, John</h1>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-100 rounded-xl shadow-sm text-xs font-bold text-gray-600">
                <CloudSun size={16} className="text-emerald-500" /> 28°C Springfield
              </div>
            </div>
          </header>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Active Area", value: "45 Acres", icon: <Shield />, color: "emerald" },
              { label: "Sum Insured", value: "₹42,000", icon: <TrendingUp />, color: "blue" },
              { label: "Unpaid Claims", value: "₹1,200", icon: <Clock />, color: "orange" },
              { label: "Policy Health", value: "98%", icon: <AlertCircle />, color: "purple" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
              >
                <div className={cn("w-10 h-10 rounded-xl mb-4 flex items-center justify-center", 
                  stat.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                  stat.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                  stat.color === 'orange' ? 'bg-orange-50 text-orange-600' :
                  'bg-purple-50 text-purple-600'
                )}>
                  {stat.icon}
                </div>
                <p className="text-xs font-bold text-gray-400 p-0 uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-black text-gray-900">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Active Policies</h2>
                <button className="text-xs font-bold text-emerald-600 hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                {policies.map((p) => (
                  <div key={p.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center font-bold text-xs text-gray-400">REF</div>
                      <div>
                        <p className="font-bold text-gray-900">{p.crop} Insurance</p>
                        <p className="text-xs text-gray-400">ID: {p.id} • Issued {p.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">₹{p.sum.toLocaleString()}</p>
                      <span className={cn(
                        "text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full",
                        p.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                      )}>{p.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Claims</h2>
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                {claims.map((c, i) => (
                  <div key={c.id} className={cn("p-6 flex items-center justify-between", i < claims.length - 1 && "border-b border-gray-50")}>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{c.type}</p>
                      <p className="text-xs text-gray-400">{c.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">₹{c.amount}</p>
                      <p className={cn("text-[10px] font-bold uppercase", c.status === 'Paid' ? 'text-emerald-500' : 'text-blue-500')}>{c.status}</p>
                    </div>
                  </div>
                ))}
                <button className="w-full py-4 text-xs font-bold text-gray-500 hover:bg-gray-50 transition-colors uppercase tracking-widest">
                  File New Claim
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

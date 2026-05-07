import { motion } from "motion/react";
import { CloudRain, Thermometer, TrendingUp, ShieldCheck, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: <CloudRain className="text-emerald-600" />,
    title: "Weather-Based Coverage",
    description: "Protection against rainfall deficit, excess rain, and unseasonal weather events that impact yields."
  },
  {
    icon: <Thermometer className="text-emerald-600" />,
    title: "Temperature Protection",
    description: "Multi-peril coverage including heatwave stress and frost damage for sensitive seasonal crops."
  },
  {
    icon: <TrendingUp className="text-emerald-600" />,
    title: "Market Price Shield",
    description: "Guard against significant drops in market prices at the time of harvest to ensure your income."
  },
  {
    icon: <ShieldCheck className="text-emerald-600" />,
    title: "Yield Assurance",
    description: "Guaranteed minimum yield payouts based on historical regional averages and data modeling."
  },
  {
    icon: <Zap className="text-emerald-600" />,
    title: "Instant Claim Settlement",
    description: "Satellite-data verified claims are processed automatically without tedious paperwork."
  },
  {
    icon: <Globe className="text-emerald-600" />,
    title: "Regional Expertise",
    description: "Tailored policies designed specifically for local agro-climatic zones and soil types."
  }
];

export const Features = () => {
  return (
    <section className="py-24 bg-gray-50/50" id="features">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 tracking-tight">Smart protection for modern agriculture</h2>
          <p className="text-lg text-gray-600">We leverage satellite imaging and localized weather data to provide the most accurate and fair insurance coverage available.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-8 bg-white rounded-3xl border border-gray-100 hover:border-emerald-100 hover:shadow-xl hover:shadow-emerald-500/5 transition-all group"
            >
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 border border-emerald-100 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed font-medium">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, ArrowRight, ArrowLeft, Upload, MapPin, User, FileText } from "lucide-react";
import { cn } from "../lib/utils";

const formSchema = z.object({
  fullName: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  farmLocation: z.string().min(5, "Location is required"),
  cropType: z.string().min(1, "Select crop type"),
  acreage: z.string().min(1, "Enter acreage"),
  identificationNumber: z.string().min(5, "ID is required"),
});

export const ApplicationForm = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors }, trigger } = useForm({
    resolver: zodResolver(formSchema),
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof z.infer<typeof formSchema>)[] = [];
    if (step === 1) fieldsToValidate = ["fullName", "email", "phone"];
    if (step === 2) fieldsToValidate = ["farmLocation", "cropType", "acreage"];
    
    const isValid = await trigger(fieldsToValidate);
    if (isValid) setStep(step + 1);
  };

  const onSubmit = (data: any) => {
    console.log("Form Data:", data);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto py-20 px-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <CheckCircle size={48} />
        </motion.div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Received!</h2>
        <p className="text-gray-600 mb-8">
          Thank you for choosing SUM. Our team will verify your satellite data and 
          land records. You will receive an update within 24 hours.
        </p>
        <button 
          onClick={() => window.location.href = "/"}
          className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-20 px-6">
      <div className="mb-12">
        <div className="flex justify-between items-center mb-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all border-2",
                step === i ? "bg-emerald-600 text-white border-emerald-600" : 
                step > i ? "bg-emerald-50 text-emerald-600 border-emerald-600" : "bg-gray-50 text-gray-300 border-gray-100"
              )}>
                {step > i ? <CheckCircle size={20} /> : i}
              </div>
              <span className={cn(
                "hidden sm:block text-xs font-bold uppercase tracking-wider",
                step === i ? "text-gray-900" : "text-gray-400"
              )}>
                {i === 1 ? "Personal" : i === 2 ? "Farm Details" : "Verification"}
              </span>
              {i < 3 && <div className="hidden sm:block w-12 h-0.5 bg-gray-100 mx-2" />}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-gray-100 shadow-xl shadow-gray-200/50 p-8 lg:p-12">
        <AnimatePresence mode="wait">
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {step === 1 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                    <User size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
                    <p className="text-sm text-gray-500">Provide your basic contact details.</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Full Name</label>
                    <input {...register("fullName")} className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="John Doe" />
                    {errors.fullName && <p className="text-xs text-red-500">{errors.fullName.message as string}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Email Address</label>
                    <input {...register("email")} className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="john@example.com" />
                    {errors.email && <p className="text-xs text-red-500">{errors.email.message as string}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                  <input {...register("phone")} className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="+1 (555) 000-0000" />
                  {errors.phone && <p className="text-xs text-red-500">{errors.phone.message as string}</p>}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Farm Details</h3>
                    <p className="text-sm text-gray-500">Information about your agricultural land.</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Farm Location / Address</label>
                  <input {...register("farmLocation")} className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="123 Farm Rd, Springfield" />
                  {errors.farmLocation && <p className="text-xs text-red-500">{errors.farmLocation.message as string}</p>}
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Primary Crop Type</label>
                    <select {...register("cropType")} className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all">
                      <option value="">Select Crop</option>
                      <option value="paddy">Paddy</option>
                      <option value="wheat">Wheat</option>
                      <option value="corn">Corn</option>
                      <option value="sugarcane">Sugarcane</option>
                    </select>
                    {errors.cropType && <p className="text-xs text-red-500">{errors.cropType.message as string}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Total Acreage</label>
                    <input {...register("acreage")} type="number" className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="10" />
                    {errors.acreage && <p className="text-xs text-red-500">{errors.acreage.message as string}</p>}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                    <FileText size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Verification</h3>
                    <p className="text-sm text-gray-500">Document uploads for land ownership.</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">Government ID Number</label>
                  <input {...register("identificationNumber")} className="w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all" placeholder="ABC123456789" />
                  {errors.identificationNumber && <p className="text-xs text-red-500">{errors.identificationNumber.message as string}</p>}
                </div>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600 shadow-sm">
                    <Upload size={20} />
                  </div>
                  <p className="font-bold text-gray-900 mb-1">Upload Land Document</p>
                  <p className="text-xs text-gray-500">PDF, JPG or PNG (Max 5MB)</p>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-8 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
                className={cn(
                  "flex items-center gap-2 px-6 py-3 font-bold rounded-xl transition-all",
                  step === 1 ? "opacity-0 pointer-events-none" : "text-gray-600 hover:bg-gray-100"
                )}
              >
                <ArrowLeft size={18} /> Previous
              </button>
              
              {step < 3 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center gap-2 px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
                >
                  Continue <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center gap-2 px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
                >
                  Submit Application <CheckCircle size={18} />
                </button>
              )}
            </div>
          </motion.form>
        </AnimatePresence>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useBrain } from '../Theme/Theme'; 
import { Check, Globe, Calendar, Layout, Loader2, X, Send, Clock, Sparkles, ChevronRight } from 'lucide-react';

const FormModal = () => {
  const { isModalOpen, closeModal } = useBrain();
  const [step, setStep] = useState(0); // 0 = Welcome, 1 = Category, 2 = Details
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  
  const detectedTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [formData, setFormData] = useState({ 
    name: '', email: '', phone: '', 
    type: 'Portfolio-Website', bookingDate: '', 
    timeZone: detectedTZ 
  });

  const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbz_0ospleIK1cYi33j6MrFHBSgQNy4iqNBr_DVEgxV76OYte9MHvksxxW6b0oztYds3/exec";

  const resetForm = () => {
    setStep(0);
    setSubmitted(false);
    setFormData({ 
      name: '', email: '', phone: '', 
      type: 'Portfolio-Website', bookingDate: '', 
      timeZone: detectedTZ 
    });
    closeModal();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch(WEB_APP_URL, {
        method: "POST",
        mode: "no-cors", 
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(formData)
      });
      setSubmitted(true);
    } catch (error) {
      alert("System Error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl" onClick={resetForm}>
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0a0a0a] border border-white/10 p-8 rounded-[2.5rem] max-w-md w-full shadow-2xl relative overflow-hidden"
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -left-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none" />

            <div className="flex justify-end mb-2">
              <button onClick={resetForm} className="text-gray-500 hover:text-white p-2 bg-white/5 rounded-full transition-colors"><X size={18} /></button>
            </div>

            <AnimatePresence mode="wait">
              {/* STEP 0: WELCOME SCREEN */}
              {step === 0 && !submitted && (
                <motion.div key="welcome" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-center py-6">
                  <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-500 border border-emerald-500/20">
                    <Sparkles size={32} />
                  </div>
                  <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white mb-3">Welcome, Partner.</h2>
                  <p className="text-gray-400 text-sm mb-10 leading-relaxed font-medium">
                    You're one step away from a fully automated business system. Let's map out your strategy.
                  </p>
                  <button 
                    onClick={() => setStep(1)}
                    className="w-full bg-emerald-500 text-black font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/10 group"
                  >
                    START CONFIGURATION <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              )}

              {/* STEP 1: CATEGORY SELECTION */}
              {step === 1 && !submitted && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
                  <h2 className="text-xl font-black italic uppercase tracking-tighter text-white mb-6 underline decoration-emerald-500/30 underline-offset-8">Select Deployment Type</h2>
                  {[
                    { id: 'Portfolio-Website', icon: <Globe />, label: 'Premium Portfolio', desc: 'Minimalist, high-end personal site.' },
                    { id: 'Website-Automation', icon: <Calendar />, label: 'Business Automation', desc: 'CRM, Booking, and Lead logic.' },
                    { id: 'Landing-Page', icon: <Layout />, label: 'Landing Page', desc: 'High-conversion sales page.' }
                  ].map((opt) => (
                    <button 
                      key={opt.id} type="button" 
                      onClick={() => { setFormData({...formData, type: opt.id}); setStep(2); }}
                      className="flex items-center gap-5 p-5 rounded-2xl border transition-all text-left w-full bg-white/5 border-white/5 hover:border-emerald-500/50 hover:bg-emerald-500/5 group"
                    >
                      <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500 group-hover:scale-110 transition-transform">{opt.icon}</div>
                      <div>
                        <p className="font-bold uppercase italic tracking-tighter text-sm text-white">{opt.label}</p>
                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{opt.desc}</p>
                      </div>
                    </button>
                  ))}
                  <button onClick={() => setStep(0)} className="w-full text-gray-600 text-[10px] font-black uppercase tracking-widest mt-4">Back</button>
                </motion.div>
              )}

              {/* STEP 2: USER DETAILS & BOOKING */}
              {step === 2 && !submitted && (
                <motion.form key="step2" onSubmit={handleSubmit} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                  <h2 className="text-xl font-black italic uppercase tracking-tighter text-white mb-6 underline decoration-emerald-500/30 underline-offset-8">Client Information</h2>
                  
                  <input required type="text" placeholder="Full Name" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-emerald-500 outline-none text-sm font-bold" 
                    onChange={e => setFormData({...formData, name: e.target.value})} />
                  
                  <input required type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-emerald-500 outline-none text-sm font-bold" 
                    onChange={e => setFormData({...formData, email: e.target.value})} />

                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                       <p className="text-[10px] text-emerald-500/60 font-black uppercase tracking-widest mb-2 px-1">Booking Window ({formData.timeZone.split('/').pop().replace('_', ' ')})</p>
                       <input required type="datetime-local" step="1800" className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:border-emerald-500 outline-none [color-scheme:dark] text-sm font-bold" 
                         onChange={e => setFormData({...formData, bookingDate: e.target.value})} />
                    </div>
                  </div>

                  <button type="submit" disabled={loading} className="w-full bg-white text-black font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-emerald-400 transition-all mt-6 shadow-xl">
                    {loading ? <Loader2 className="animate-spin" /> : "SECURE MY SESSION"} <Send size={18} />
                  </button>
                  
                  <button type="button" onClick={() => setStep(1)} className="w-full text-gray-600 text-[10px] font-black uppercase tracking-widest">Change Category</button>
                </motion.form>
              )}

              {/* SUCCESS STATE */}
              {submitted && (
                <motion.div key="success" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center py-10 text-center">
                  <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6 border border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                    <Check className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">Session Secured</h3>
                  <p className="text-gray-400 text-xs mt-4 px-6 italic leading-relaxed font-medium">
                    Our automation engine has registered your request. An invitation for your strategy session has been dispatched.
                  </p>
                  <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-2xl w-full">
                    <p className="text-[10px] uppercase font-black text-gray-500 tracking-widest mb-1">Assigned Slot</p>
                    <p className="text-emerald-500 font-black text-sm uppercase">
                      {new Date(formData.bookingDate).toLocaleString('en-US', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <button onClick={resetForm} className="mt-10 px-12 py-4 bg-white/5 border border-white/10 rounded-full text-white font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all">Exit Console</button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default FormModal;
import React, { useState } from "react";
import { Calendar as CalendarIcon, Clock, Users, Gift, Star, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { bookingService } from "../services/db";

export default function Booking() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    package: "",
    guests: 45,
    childName: "",
    childAge: "",
    theme: "",
    whatsapp: ""
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const packages = [
    { id: "festa-dos-sonhos", name: "Pacote Festa dos Sonhos (Tudo Incluso)" }
  ];

  const handleSubmit = async () => {
    if (!formData.childName || !formData.whatsapp) return;
    
    setLoading(true);
    try {
      await bookingService.create({
        childName: formData.childName,
        childAge: Number(formData.childAge),
        date: formData.date,
        timeSlot: formData.time,
        packageId: formData.package || 'festa-dos-sonhos',
        guestCount: formData.guests,
        theme: formData.theme,
        whatsapp: formData.whatsapp,
        totalPrice: 5446
      });
      
      // WhatsApp Redirect
      const message = `Olá! Gostaria de confirmar minha reserva para a *Festa dos Sonhos*!%0A%0A*Detalhes:*%0A- Criança: ${formData.childName} (${formData.childAge} anos)%0A- Data: ${formData.date}%0A- Horário: ${formData.time}%0A- Tema: ${formData.theme}%0A- Pacote: Festa dos Sonhos%0A%0AEstou aguardando o contato para confirmar os detalhes! ✨`;
      const whatsappUrl = `https://wa.me/5521999998484?text=${message}`;
      
      setStep(3);
      
      // Open WhatsApp in new tab after a short delay
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 2000);

    } catch (error) {
      console.error("Erro ao enviar reserva:", error);
      alert("Houve um erro ao enviar sua reserva. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  // Pre-select the only package if it's the only one
  React.useEffect(() => {
    if (packages.length === 1 && !formData.package) {
      setFormData(prev => ({ ...prev, package: packages[0].id }));
    }
  }, []);

  return (    <div className="pt-56 pb-24 min-h-screen relative overflow-hidden bg-white">
      <div className="absolute top-0 left-0 w-full h-96 bg-primary/5 -z-10 blob-shape rotate-180" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-[4rem] shadow-[0_32px_64px_rgba(0,0,0,0.1)] overflow-hidden border-8 border-gray-50 flex flex-col md:flex-row">
          {/* Sidebar with Info */}
          <div className="md:w-96 bg-primary p-16 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <Link to="/" className="inline-block mb-12 bg-white/20 p-4 rounded-3xl hover:bg-white/30 transition-all">
                <ArrowLeft className="w-8 h-8" />
              </Link>
              <h2 className="text-5xl font-display mb-10 leading-tight">Vamos planejar a sua <span className="text-secondary">Festa Mágica!</span></h2>
              <div className="space-y-10">
                {[
                  { n: 1, t: "DATA & PACOTE", active: step >= 1 },
                  { n: 2, t: "DETALHES DA FESTA", active: step >= 2 },
                  { n: 3, t: "CONFIRMAÇÃO!", active: step >= 3 }
                ].map((s) => (
                  <div key={s.n} className={`flex items-center gap-6 transition-opacity ${s.active ? 'opacity-100' : 'opacity-40'}`}>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-display text-2xl border-4 ${s.active ? 'bg-secondary text-dark border-white' : 'bg-white/20 border-white/20'}`}>
                      {s.n}
                    </div>
                    <span className="font-display text-xl tracking-wider">{s.t}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blob-shape -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 blob-shape -ml-32 -mb-32" />
          </div>

          {/* Form Area */}
          <div className="flex-1 p-16 bg-white">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-10"
                >
                  <div>
                    <h3 className="text-4xl font-display text-dark mb-10">Por onde começamos?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xl font-display text-gray-500 uppercase ml-2 tracking-widest">DATA DA FESTA</label>
                        <input 
                          type="date" 
                          className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-[2rem] focus:border-primary focus:bg-white focus:outline-none transition-all text-xl font-medium"
                          value={formData.date}
                          onChange={(e) => setFormData({...formData, date: e.target.value})}
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xl font-display text-gray-500 uppercase ml-2 tracking-widest">HORÁRIO</label>
                        <select 
                          className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-[2rem] focus:border-primary focus:bg-white focus:outline-none transition-all text-xl font-medium appearance-none"
                          value={formData.time}
                          onChange={(e) => setFormData({...formData, time: e.target.value})}
                        >
                          <option value="">Escolha um...</option>
                          <option value="10:00">Manhã (10h - 14h)</option>
                          <option value="15:00">Tarde (15h - 19h)</option>
                          <option value="20:00">Noite (20h - 00h)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <label className="text-xl font-display text-gray-500 uppercase ml-2">QUAL O PACOTE?</label>
                    <div className="grid grid-cols-1 gap-4">
                      {packages.map((pkg) => (
                        <label 
                          key={pkg.id} 
                          className={`p-8 border-4 rounded-[2rem] cursor-pointer transition-all flex items-center justify-between group ${
                            formData.package === pkg.id ? "border-primary bg-primary/5" : "border-gray-50 hover:border-primary/30"
                          }`}
                        >
                          <div className="flex items-center gap-6">
                            <input type="radio" name="package" className="hidden" checked={formData.package === pkg.id} onChange={() => setFormData({...formData, package: pkg.id})} />
                            <div className={`w-8 h-8 rounded-full border-4 flex items-center justify-center transition-all ${formData.package === pkg.id ? "border-primary bg-primary scale-110" : "border-gray-200"}`}>
                              {formData.package === pkg.id && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                            </div>
                            <span className="text-2xl font-display text-dark">{pkg.name}</span>
                          </div>
                          <Star className={`w-6 h-6 transition-all ${formData.package === pkg.id ? "text-secondary fill-secondary scale-125" : "text-gray-100"}`} />
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-10">
                    <button 
                      onClick={nextStep}
                      disabled={!formData.date || !formData.time || !formData.package}
                      className="w-full py-6 bg-primary text-white rounded-[2rem] font-display text-3xl hover:scale-105 transition-transform shadow-2xl shadow-primary/30 flex items-center justify-center gap-4 disabled:opacity-50 disabled:hover:scale-100"
                    >
                      PRÓXIMO PASSO <ArrowRight className="w-8 h-8" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="space-y-10"
                >
                  <div className="space-y-8">
                    <h3 className="text-4xl font-display text-dark mb-10">Quem é o aniversariante?</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xl font-display text-gray-500 uppercase ml-2">NOME DA CRIANÇA</label>
                        <input 
                          type="text" 
                          placeholder="Ex: Pedro"
                          className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-[2rem] focus:border-primary focus:bg-white focus:outline-none transition-all text-xl font-medium"
                          value={formData.childName}
                          onChange={(e) => setFormData({...formData, childName: e.target.value})}
                          required
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xl font-display text-gray-500 uppercase ml-2">QUANTOS ANINHOS?</label>
                        <input 
                          type="number" 
                          placeholder="Ex: 5"
                          className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-[2rem] focus:border-primary focus:bg-white focus:outline-none transition-all text-xl font-medium"
                          value={formData.childAge}
                          onChange={(e) => setFormData({...formData, childAge: e.target.value})}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xl font-display text-gray-500 uppercase ml-2">TEMA DA FESTA</label>
                      <input 
                        type="text" 
                        placeholder="Ex: Dinossauros, Espaço..."
                        className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-[2rem] focus:border-primary focus:bg-white focus:outline-none transition-all text-xl font-medium"
                        value={formData.theme}
                        onChange={(e) => setFormData({...formData, theme: e.target.value})}
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="text-xl font-display text-gray-500 uppercase ml-2">WHATSAPP DOS PAIS</label>
                      <input 
                        type="tel" 
                        placeholder="(21) 99999-8484"
                        className="w-full p-6 bg-gray-50 border-4 border-transparent rounded-[2rem] focus:border-primary focus:bg-white focus:outline-none transition-all text-xl font-medium"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="pt-10 flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={prevStep}
                      className="flex-1 py-6 bg-gray-100 text-gray-500 rounded-[2rem] font-display text-2xl hover:bg-gray-200 transition-all flex items-center justify-center gap-3"
                    >
                      <ArrowLeft className="w-6 h-6" /> VOLTAR
                    </button>
                    <button 
                      onClick={handleSubmit}
                      disabled={loading || !formData.childName || !formData.whatsapp || !formData.childAge}
                      className="flex-[2] py-6 bg-primary text-white rounded-[2rem] font-display text-3xl hover:scale-105 transition-transform shadow-2xl shadow-primary/30 flex items-center justify-center gap-4 disabled:opacity-50"
                    >
                      {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : <><Gift className="w-8 h-8" /> ENVIAR PEDIDO!</>}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-40 h-40 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-10 blob-shape">
                     <Gift className="w-20 h-20" />
                  </div>
                  <h3 className="text-5xl font-display text-dark mb-6">Pedido Enviado! ✨</h3>
                  <p className="text-2xl text-gray-500 font-medium mb-12 max-w-md mx-auto leading-relaxed">
                    Oba! Recebemos sua mensagem. Em breve nossa equipe vai bater um papo com você no WhatsApp!
                  </p>
                  <Link to="/" className="inline-block px-12 py-6 bg-primary text-white rounded-full font-display text-2xl hover:scale-110 transition-transform shadow-xl shadow-primary/30">
                     VOLTAR PARA O INÍCIO
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

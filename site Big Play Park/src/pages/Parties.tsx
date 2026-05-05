import React from "react";
import { motion } from "motion/react";
import { Check, Info, Users, Clock, ArrowRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import { trackEvent } from "../lib/tracking";

const packages = [
  {
    id: "festa-dos-sonhos",
    name: "Festa dos Sonhos",
    description: "Tudo incluso para uma celebração perfeita!",
    price: "5.446",
    priceOriginal: "7.780",
    guests: "45 Convidados",
    duration: "4 Horas de Diversão",
    popular: true,
    features: [
      "Decoração Completa Inclusa",
      "Buffet Completo",
      "Bebidas Não Alcoólicas à vontade",
      "Acesso ao Parque Liberado",
      "Diversos Temas para Escolher"
    ],
    notIncluded: []
  }
];

export default function Parties() {
  return (
    <div className="pt-56 pb-24 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-primary/10 blur-3xl blob-shape" />
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-secondary/10 blur-3xl blob-shape" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-6 py-2 bg-accent/20 text-accent font-bold rounded-full mb-6 font-display text-xl"
          >
            MAMÃES DE JOÃO PESSOA! 📍
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-display text-dark mb-6 leading-tight">A Festa dos Sonhos <br/><span className="text-primary italic">Com Tudo Incluso!</span></h1>
          <p className="text-2xl text-gray-600 font-medium max-w-3xl mx-auto leading-relaxed">
            Preparamos uma oferta exclusiva para tornar o aniversário do seu filho inesquecível e sem preocupações.
          </p>
        </div>

        <div className="flex justify-center mb-32">
          {packages.map((pkg) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-full max-w-2xl p-12 md:p-16 rounded-[4rem] border-8 border-primary bg-white shadow-2xl rotate-1 shadow-primary/20"
            >
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-secondary text-dark px-10 py-4 rounded-full text-2xl font-display shadow-lg rotate-[-2deg] border-4 border-white">
                OFERTA ESPECIAL! ✨
              </span>
              
              <div className="mb-10 text-center">
                <h3 className="text-5xl md:text-6xl font-display text-dark mb-4">{pkg.name}</h3>
                <div className="w-24 h-2 bg-primary mx-auto rounded-full" />
              </div>
              
              <div className="mb-12 flex flex-col items-center">
                <span className="text-3xl text-gray-400 line-through font-display">R$ {pkg.priceOriginal}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-display text-primary">POR APENAS</span>
                  <span className="text-7xl md:text-9xl font-display text-dark tracking-tighter">R$ {pkg.price}</span>
                </div>
                <span className="text-gray-500 font-display text-2xl uppercase tracking-widest mt-4">Para {pkg.guests}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
                {pkg.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-4 text-xl font-medium text-gray-700 bg-gray-50 p-5 rounded-3xl list-none">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white shrink-0">
                      <Check className="w-5 h-5" />
                    </div>
                    {feat}
                  </li>
                ))}
              </div>

              <Link
                to="/agendar"
                onClick={() => trackEvent('Schedule', { content_name: pkg.name })}
                className="w-full py-8 md:py-10 rounded-[2.5rem] bg-primary text-white font-display text-3xl md:text-4xl transition-all flex items-center justify-center gap-4 shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95"
              >
                Reservar Agora! <ArrowRight className="w-8 h-8" />
              </Link>
              
              <p className="text-center mt-8 text-gray-400 font-display text-lg uppercase tracking-wider">Vagas limitadas! Garanta já a data!</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

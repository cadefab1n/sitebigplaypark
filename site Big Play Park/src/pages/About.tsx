import React from "react";
import { motion } from "motion/react";
import { Shield, Target, Eye, Users, Heart } from "lucide-react";

const availableImages = [16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35];

export default function About() {
  const storyImage = `/park-${availableImages[2] || availableImages[0]}.jpeg`;
  const teamImage = `/park-${availableImages[availableImages.length - 1]}.jpeg`;

  return (
    <div className="pt-56 pb-24 relative overflow-hidden">
      <div className="absolute top-20 -right-20 w-96 h-96 bg-primary/10 blur-3xl blob-shape" />
      <div className="absolute bottom-20 -left-20 w-96 h-96 bg-secondary/10 blur-3xl blob-shape" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Story Section */}
        <div className="flex flex-col lg:flex-row items-center gap-20 mb-40">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h1 className="text-7xl md:text-8xl font-display text-dark mb-10 leading-tight">
                Era uma vez... <br />
                <span className="text-primary italic">A Nossa Mágica!</span>
              </h1>
              <p className="text-2xl text-gray-600 mb-8 font-medium leading-relaxed">
                O Big Play Park nasceu de um sonho gigante: criar um lugar onde as crianças pudessem ser exploradoras, heróis e inventores, tudo no mesmo dia! 🌈
              </p>
              <p className="text-xl text-gray-500 mb-12 font-medium leading-relaxed">
                Cada cantinho do nosso parque foi desenhado para ser uma aventura segura, colorida e cheia de descobertas incríveis.
              </p>
              <div className="grid grid-cols-2 gap-10">
                <div className="p-8 bg-white border-8 border-primary/10 rounded-[3rem] shadow-xl rotate-[-2deg] bubbly-shadow">
                  <span className="text-6xl font-display text-primary block mb-2">500+</span>
                  <span className="text-lg text-gray-500 font-bold uppercase tracking-wider">Festas Mágicas</span>
                </div>
                <div className="p-8 bg-white border-8 border-secondary/20 rounded-[3rem] shadow-xl rotate-[2deg] bubbly-shadow">
                  <span className="text-6xl font-display text-secondary block mb-2">15k+</span>
                  <span className="text-lg text-gray-500 font-bold uppercase tracking-wider">Sorrisos Felizes</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <img
                src={storyImage}
                alt="Our Story"
                className="rounded-[5rem] shadow-2xl border-[16px] border-white rotate-2 bg-white object-cover object-bottom w-full h-[600px]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-rainbow-gradient blob-shape animate-bounce flex items-center justify-center shadow-2xl border-8 border-white">
                <Heart className="w-16 h-16 text-white fill-white" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-40">
          {[
            { icon: <Target className="w-12 h-12" />, color: "bg-primary", title: "NOSSA MISSÃO", desc: "Criar momentos que os pequenos vão lembrar com carinho pelo resto da vida." },
            { icon: <Eye className="w-12 h-12" />, color: "bg-info", title: "NOSSA VISÃO", desc: "Ser o parque mais divertido e seguro do mundo inteirinho!" },
            { icon: <Heart className="w-12 h-12" />, color: "bg-accent", title: "NOSSOS VALORES", desc: "Segurança de ferro, alegria de sol e amizade sempre em primeiro lugar." }
          ].map((item, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -15, rotate: idx % 2 === 0 ? 1 : -1 }}
              className="p-12 bg-white border-8 border-gray-50 rounded-[4rem] shadow-2xl text-center relative overflow-hidden bubbly-shadow"
            >
              <div className={`w-28 h-28 ${item.color} blob-shape flex items-center justify-center text-white mx-auto mb-10 shadow-lg rotate-3`}>
                {item.icon}
              </div>
              <h3 className="text-4xl font-display text-dark mb-6 tracking-wider">{item.title}</h3>
              <p className="text-2xl text-gray-600 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Team Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold text-dark mb-4">Nossa Equipe de Recreadores</h2>
          <p className="text-gray-500 font-light max-w-2xl mx-auto">
            Treinados não apenas para monitorar, mas para brincar, educar e garantir que cada minuto no parque seja produtivo e divertido.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group overflow-hidden rounded-[3rem] relative aspect-video shadow-2xl border-8 border-white rotate-1 hover:rotate-0 transition-all duration-500"
          >
            <img
              src={teamImage}
              alt="Nossa Equipe"
              className="w-full h-full object-cover object-bottom group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent flex flex-col justify-end p-12">
              <span className="text-white text-4xl font-display mb-2">Time Big Play Park</span>
              <span className="text-secondary text-xl font-display">João Pessoa, PB</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
